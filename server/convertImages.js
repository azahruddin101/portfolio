const fs = require('fs');
const path = require('path');

// Function to convert image to base64
function imageToBase64(imagePath) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const ext = path.extname(imagePath).toLowerCase();
    
    let mimeType;
    switch(ext) {
      case '.png':
        mimeType = 'image/png';
        break;
      case '.jpg':
      case '.jpeg':
        mimeType = 'image/jpeg';
        break;
      case '.gif':
        mimeType = 'image/gif';
        break;
      case '.webp':
        mimeType = 'image/webp';
        break;
      default:
        mimeType = 'image/png';
    }
    
    return `data:${mimeType};base64,${base64Image}`;
  } catch (error) {
    console.error(`Error converting ${imagePath}:`, error.message);
    return '';
  }
}

// Convert all project images
const projectsDir = path.join(__dirname, '../src/assets/projects');

console.log('🖼️  Converting images to base64...\n');

const images = {
  arsved: imageToBase64(path.join(projectsDir, 'arsved.png')),
  cnews: imageToBase64(path.join(projectsDir, 'cnews.png')),
  cvbuilder: imageToBase64(path.join(projectsDir, 'cvbuilder.png'))
};

// Write to a JSON file
const outputPath = path.join(__dirname, 'imageData.json');
fs.writeFileSync(outputPath, JSON.stringify(images, null, 2));

console.log('✅ Images converted successfully!');
console.log('📁 Output saved to: imageData.json\n');

// Display file sizes
Object.entries(images).forEach(([name, data]) => {
  const sizeKB = (data.length / 1024).toFixed(2);
  const sizeMB = (data.length / (1024 * 1024)).toFixed(2);
  console.log(`${name}.png: ${sizeKB} KB (${sizeMB} MB)`);
});

console.log('\n💡 Now run: node seed.js to populate the database with images!');
