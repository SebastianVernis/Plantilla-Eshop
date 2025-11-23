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
  console.error('Ejecuta el script con: BLACKBOX_API_KEY=tu_api_key node generate_articles.js');
  process.exit(1);
}

// Crear directorio para imágenes si no existe
const imagesDir = path.join(__dirname, 'public', 'images', 'articles');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log('Directorio de imágenes de artículos creado:', imagesDir);
}

// Crear directorio para datos JSON si no existe
const dataDir = path.join(__dirname, 'src', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log('Directorio de datos creado:', dataDir);
}

// Lista de artículos a generar
const articles = [
  {
    id: 1,
    title: "Tendencias del rubro para primavera 2026",
    slug: "tendencias-moda-primavera-2026",
    summary: "Descubre las tendencias que dominarán la moda en la próxima temporada de primavera.",
    prompt: "Professional fashion photography of spring 2026 clothing trends, models showcasing colorful outfits on a runway, high-end fashion, bright lighting"
  },
  {
    id: 2,
    title: "Guía de estilos básicos que siempre serán útiles",
    slug: "guia-estilos-basicos",
    summary: "Los elementos esenciales para un guardarropa atemporal que siempre te harán lucir bien.",
    prompt: "Professional fashion photography of timeless wardrobe essentials, white shirt, black pants, denim jacket, and trench coat arranged neatly, neutral background"
  },
  {
    id: 3,
    title: "Cómo combinar colores en tu outfit diario",
    slug: "combinar-colores-outfit",
    summary: "Aprende a crear combinaciones de colores que realcen tu imagen personal.",
    prompt: "Professional fashion photography showing color wheel outfit combinations, different colored clothing pieces arranged to show complementary and contrasting colors"
  },
  {
    id: 4,
    title: "Moda sostenible: marcas que cuidan el planeta",
    slug: "moda-sostenible-marcas",
    summary: "Marcas de ropa que están comprometidas con la sostenibilidad y el medio ambiente.",
    prompt: "Professional fashion photography of sustainable clothing, eco-friendly fabrics, recycled materials clothing with green plants in background, natural lighting"
  },
  {
    id: 5,
    title: "El regreso de la moda de los años 90",
    slug: "regreso-moda-noventa",
    summary: "Los estilos noventeros están de vuelta y te mostramos cómo adaptarlos al presente.",
    prompt: "Professional fashion photography of 90s style clothing comeback, baggy jeans, crop tops, flannel shirts, chunky sneakers, retro styling"
  },
  {
    id: 6,
    title: "Vestir para el éxito: moda en el entorno laboral",
    slug: "vestir-exito-entorno-laboral",
    summary: "Consejos para construir un guardarropa profesional que transmita confianza.",
    prompt: "Professional business attire fashion photography, well-tailored suits, professional dresses, and formal office wear on models in corporate setting"
  },
  {
    id: 7,
    title: "Accesorios que transforman cualquier outfit",
    slug: "accesorios-transforman-outfit",
    summary: "Cómo los accesorios adecuados pueden llevar tu conjunto al siguiente nivel.",
    prompt: "Professional fashion photography of statement accessories - bold jewelry, designer bags, stylish scarves, watches and hats, arranged aesthetically"
  },
  {
    id: 8,
    title: "Cuidados especiales para prendas delicadas",
    slug: "cuidados-prendas-delicadas",
    summary: "Guía para mantener en perfectas condiciones tus prendas más especiales.",
    prompt: "Professional photography of clothing care, delicate garments being carefully handled, silk and wool items with gentle washing products"
  },
  {
    id: 9,
    title: "Zapatos para cada ocasión: guía completa",
    slug: "zapatos-cada-ocasion",
    summary: "El calzado adecuado para cada momento, desde lo casual hasta lo formal.",
    prompt: "Professional footwear photography showing various shoe styles - sneakers, loafers, high heels, boots and formal shoes arranged by occasion type"
  },
  {
    id: 10,
    title: "Tejidos de temporada: cuáles elegir y por qué",
    slug: "tejidos-temporada",
    summary: "Los mejores materiales para cada estación del año y cómo reconocer su calidad.",
    prompt: "Professional textile photography showing seasonal fabrics - linen, cotton, wool, and synthetic materials with close-up textures and seasonal appropriate clothing"
  },
  {
    id: 11,
    title: "Estilos de vestir según la forma del cuerpo",
    slug: "estilos-segun-cuerpo",
    summary: "Cómo elegir prendas que favorezcan tu tipo de cuerpo y realcen tus mejores atributos.",
    prompt: "Professional fashion photography showing clothing styles for different body types, models with various body shapes wearing flattering outfits"
  },
  {
    id: 12,
    title: "Guía definitiva para comprar jeans perfectos",
    slug: "guia-comprar-jeans",
    summary: "Todo lo que necesitas saber para encontrar los vaqueros que mejor se adapten a ti.",
    prompt: "Professional denim photography showing various jean styles - skinny, straight, bootcut, wide leg - on different models, denim texture details"
  },
  {
    id: 13,
    title: "Vestidos para cada tipo de evento",
    slug: "vestidos-cada-evento",
    summary: "Desde casual hasta gala: cómo escoger el vestido perfecto para cualquier ocasión.",
    prompt: "Professional fashion photography of various dress styles for different occasions - casual day dresses, cocktail dresses, formal gowns on models"
  },
  {
    id: 14,
    title: "Ropa deportiva que combina funcionalidad y estilo",
    slug: "ropa-deportiva-funcional-estilo",
    summary: "Las mejores opciones para lucir bien mientras te mantienes activo.",
    prompt: "Professional sportswear fashion photography, athletic models wearing stylish workout clothes, running gear, yoga outfits, technical fabrics"
  },
  {
    id: 15,
    title: "Historia de las casas de moda más emblemáticas",
    slug: "historia-casas-moda",
    summary: "Un recorrido por el legado de las marcas que han definido la moda durante décadas.",
    prompt: "Professional fashion photography showing iconic fashion house designs through history, vintage and modern high-fashion pieces from famous designers"
  },
  {
    id: 16,
    title: "El arte de las capas: cómo vestir en otoño",
    slug: "arte-capas-vestir-otono",
    summary: "Técnicas para combinar diferentes prendas y crear looks perfectos para el otoño.",
    prompt: "Professional autumn fashion photography, models wearing layered fall outfits with sweaters, jackets, scarves in warm autumn colors, outdoor setting"
  },
  {
    id: 17,
    title: "Tendencias en trajes de baño para el próximo verano",
    slug: "tendencias-trajes-bano",
    summary: "Las siluetas, colores y estampados que veremos en las playas la próxima temporada.",
    prompt: "Professional swimwear fashion photography, models wearing trending swimsuit styles, beach setting with bright summer lighting"
  },
  {
    id: 18,
    title: "Cómo reconocer prendas de calidad al comprar",
    slug: "reconocer-prendas-calidad",
    summary: "Claves para identificar buenos materiales y confección en la ropa que adquieres.",
    prompt: "Professional clothing quality photography, close-up details of well-made garments, stitching details, fabric quality, garment construction"
  },
  {
    id: 19,
    title: "Moda circular: cómo dar nueva vida a tu ropa",
    slug: "moda-circular-nueva-vida",
    summary: "Consejos para reciclar, reutilizar y reinventar las prendas de tu armario.",
    prompt: "Professional fashion photography of upcycled clothing, transformed garments, sustainable fashion workshop with recycled materials"
  },
  {
    id: 20,
    title: "Los mejores looks para festivales y conciertos",
    slug: "looks-festivales-conciertos",
    summary: "Outfits cómodos pero con estilo para disfrutar de eventos musicales al aire libre.",
    prompt: "Professional festival fashion photography, models in boho-chic outfits, colorful festival clothing, outdoor music festival setting"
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
          const jsonResponse = JSON.parse(responseData);
          
          if (jsonResponse.choices && jsonResponse.choices[0] && jsonResponse.choices[0].message) {
            const imageContent = jsonResponse.choices[0].message.content;
            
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

// Función para generar contenido de artículo usando Blackbox API
async function generateArticleContent(title, summary) {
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

    const prompt = `Escribe un artículo en español para un blog de moda sobre el tema: "${title}". 
    Resumen: "${summary}"
    
    El artículo debe tener aproximadamente 500 palabras, con una introducción, desarrollo y conclusión.
    Utiliza un tono profesional pero accesible, y proporciona consejos prácticos o información interesante.
    No uses markdown, solo texto plano. Escribe como si fueras un experto en moda.`;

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
          const jsonResponse = JSON.parse(responseData);
          
          if (jsonResponse.choices && jsonResponse.choices[0] && jsonResponse.choices[0].message) {
            const content = jsonResponse.choices[0].message.content;
            resolve(content);
          } else {
            console.log('Respuesta completa:', jsonResponse);
            resolve(`No se pudo generar contenido para el artículo "${title}"`);
          }
        } catch (error) {
          reject(`Error procesando la respuesta para el artículo "${title}": ${error.message}`);
        }
      });
    });

    req.on('error', (error) => {
      reject(`Error en la solicitud para el artículo "${title}": ${error.message}`);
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

// Generar contenido e imágenes para todos los artículos
async function generateAllArticles() {
  console.log('Iniciando generación de artículos...');
  
  const articlesWithContent = [];

  for (const article of articles) {
    try {
      // Generar imagen para el artículo
      console.log(`Generando imagen para artículo: ${article.title}`);
      const imageName = `article-${article.id}`;
      const imageResult = await generateImage(article.prompt, imageName);
      console.log(`Resultado imagen: ${imageResult}`);
      
      // Generar contenido para el artículo
      console.log(`Generando contenido para artículo: ${article.title}`);
      const content = await generateArticleContent(article.title, article.summary);
      
      // Crear objeto completo del artículo
      const fullArticle = {
        ...article,
        image: `/images/articles/${imageName}.jpg`,
        content: content,
        date: new Date().toISOString().split('T')[0]
      };
      
      articlesWithContent.push(fullArticle);
      console.log(`Artículo "${article.title}" generado correctamente`);
      
      // Esperar entre solicitudes para evitar límites de tasa
      await new Promise(resolve => setTimeout(resolve, 3000));
    } catch (error) {
      console.error(`Error generando artículo ${article.title}:`, error);
    }
  }
  
  // Guardar todos los artículos en un archivo JSON
  fs.writeFileSync(
    path.join(dataDir, 'articles.json'), 
    JSON.stringify(articlesWithContent, null, 2)
  );
  
  console.log(`${articlesWithContent.length} artículos generados y guardados en ${dataDir}/articles.json`);
  console.log('Proceso de generación de artículos completado');
}

// Iniciar el proceso
generateAllArticles();