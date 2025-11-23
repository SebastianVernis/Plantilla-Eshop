import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Verificar si existe la variable de entorno BLACKBOX_API_KEY
const BLACKBOX_API_KEY = process.env.BLACKBOX_API_KEY;
if (!BLACKBOX_API_KEY) {
  console.error('Error: La variable de entorno BLACKBOX_API_KEY no está configurada.');
  console.error('Ejecuta el script con: BLACKBOX_API_KEY=tu_api_key node generate_images.js');
  process.exit(1);
}

// Crear directorio para imágenes si no existe
const imagesDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log('Directorio de imágenes creado:', imagesDir);
}

// Lista de prompts para generar imágenes de productos
const productPrompts = [
  {
    name: 'camisa-slim',
    prompt: 'Professional product photography of a slim fit cotton shirt for men, blue color, white background, high quality, fashion store'
  },
  {
    name: 'vestido-floral',
    prompt: 'Professional product photography of a floral summer dress for women, pink floral pattern, white background, high quality, fashion store'
  },
  {
    name: 'jeans-relaxed',
    prompt: 'Professional product photography of relaxed fit jeans for men, dark blue denim, white background, high quality, fashion store'
  },
  {
    name: 'sueter-oversize',
    prompt: 'Professional product photography of an oversize knit sweater for women, beige color, white background, high quality, fashion store'
  },
  {
    name: 'chaqueta-bomber',
    prompt: 'Professional product photography of a black bomber jacket for men, white background, high quality, fashion store'
  },
  {
    name: 'falda-plisada',
    prompt: 'Professional product photography of a pleated midi skirt for women, black color, white background, high quality, fashion store'
  },
  {
    name: 'camiseta-basica',
    prompt: 'Professional product photography of a premium basic t-shirt for men, white color, white background, high quality, fashion store'
  },
  {
    name: 'blazer-estructurado',
    prompt: 'Professional product photography of a structured blazer for women, black color, white background, high quality, fashion store'
  },
  {
    name: 'hero-banner',
    prompt: 'Wide fashion banner showing trendy clothing collection for an online store, models wearing latest fashion, studio lighting, white background, professional photography'
  },
  {
    name: 'category-women',
    prompt: 'Fashion category image for women\'s clothing, model wearing stylish outfit, neutral background, professional fashion photography'
  },
  {
    name: 'category-men',
    prompt: 'Fashion category image for men\'s clothing, model wearing stylish outfit, neutral background, professional fashion photography'
  },
  {
    name: 'category-accessories',
    prompt: 'Fashion category image for accessories, stylish bags, jewelry and watches, neutral background, professional fashion photography'
  },
  {
    name: 'category-sale',
    prompt: 'Fashion sale category image, clothing with discount tags, vibrant colors, professional retail photography'
  }
];

// Función para generar una imagen usando Blackbox API
async function generateImage(prompt, imageName) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.blackbox.ai',
      path: '/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${BLACKBOX_API_KEY}`
      }
    };

    const data = JSON.stringify({
      model: "blackboxai/black-forest-labs/flux-1.1-pro-ultra",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const req = https.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          // Procesar la respuesta (esto puede variar según la estructura exacta de la respuesta de la API)
          const jsonResponse = JSON.parse(responseData);
          
          // Suponiendo que la respuesta contiene una URL de imagen o datos base64
          // Ajusta esto según la documentación real de Blackbox
          if (jsonResponse.choices && jsonResponse.choices[0] && jsonResponse.choices[0].message) {
            const imageContent = jsonResponse.choices[0].message.content;
            
            // Guardar la imagen (ajusta esto según el formato de respuesta real)
            if (imageContent.startsWith('data:image')) {
              // Si es base64
              const base64Data = imageContent.split(',')[1];
              fs.writeFileSync(path.join(imagesDir, `${imageName}.jpg`), Buffer.from(base64Data, 'base64'));
              resolve(`${imageName}.jpg generada correctamente`);
            } else if (imageContent.startsWith('http')) {
              // Si es URL, descarga la imagen
              downloadImage(imageContent, path.join(imagesDir, `${imageName}.jpg`))
                .then(() => resolve(`${imageName}.jpg descargada correctamente`))
                .catch(reject);
            } else {
              resolve(`No se pudo procesar la respuesta para ${imageName}`);
            }
          } else {
            console.log('Respuesta completa:', jsonResponse);
            resolve(`Formato de respuesta inesperado para ${imageName}`);
          }
        } catch (error) {
          reject(`Error procesando la respuesta para ${imageName}: ${error.message}`);
        }
      });
    });

    req.on('error', (error) => {
      reject(`Error en la solicitud para ${imageName}: ${error.message}`);
    });

    req.write(data);
    req.end();
  });
}

// Función para descargar una imagen desde una URL
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, response => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', err => {
      fs.unlink(filepath, () => {
        reject(err);
      });
    });
  });
}

// Generar todas las imágenes
async function generateAllImages() {
  console.log('Iniciando generación de imágenes...');
  
  for (const item of productPrompts) {
    try {
      console.log(`Generando imagen para: ${item.name}`);
      const result = await generateImage(item.prompt, item.name);
      console.log(`Resultado: ${result}`);
      
      // Esperar un tiempo entre solicitudes para evitar límites de tasa
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Error generando ${item.name}:`, error);
    }
  }
  
  console.log('Proceso de generación de imágenes completado');
}

// Iniciar el proceso
generateAllImages();