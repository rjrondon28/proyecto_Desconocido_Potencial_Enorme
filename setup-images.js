const fs = require('fs');
const path = require('path');

// Source directories
const logoDir = 'C:\\Users\\Windows\\Desktop\\logo montessori';
const archivosDir = 'C:\\Users\\Windows\\Desktop\\motessori archivos';
const targetDir = 'C:\\Users\\Windows\\Desktop\\montessori\\public\\images';

// Ensure target directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Copy logo
const logoFile = 'WhatsApp Image 2025-10-12 at 1.26.18 AM.jpeg';
const logoSource = path.join(logoDir, logoFile);
const logoTarget = path.join(targetDir, 'logo.jpg');

try {
  fs.copyFileSync(logoSource, logoTarget);
  console.log('Logo copied successfully');
} catch (err) {
  console.error('Error copying logo:', err);
}

// Copy images from archivos folder
try {
  const files = fs.readdirSync(archivosDir);
  const imageFiles = files.filter(file =>
    file.toLowerCase().endsWith('.jpeg') || file.toLowerCase().endsWith('.jpg')
  );

  console.log(`Found ${imageFiles.length} images`);

  // Copy hero image
  if (imageFiles[0]) {
    fs.copyFileSync(
      path.join(archivosDir, imageFiles[0]),
      path.join(targetDir, 'hero.jpg')
    );
    console.log('Hero image copied');
  }

  // Copy about image
  if (imageFiles[1]) {
    fs.copyFileSync(
      path.join(archivosDir, imageFiles[1]),
      path.join(targetDir, 'about.jpg')
    );
    console.log('About image copied');
  }

  // Copy program images
  for (let i = 0; i < 3; i++) {
    if (imageFiles[i + 2]) {
      fs.copyFileSync(
        path.join(archivosDir, imageFiles[i + 2]),
        path.join(targetDir, `program${i + 1}.jpg`)
      );
      console.log(`Program ${i + 1} image copied`);
    }
  }

  // Copy gallery images
  const galleryCount = Math.min(20, imageFiles.length - 5);
  for (let i = 0; i < galleryCount; i++) {
    if (imageFiles[i + 5]) {
      fs.copyFileSync(
        path.join(archivosDir, imageFiles[i + 5]),
        path.join(targetDir, `gallery${i + 1}.jpg`)
      );
    }
  }
  console.log(`${galleryCount} gallery images copied`);

  // Create a placeholder image info file
  console.log('\nImage setup complete!');
  console.log(`Total images in target: ${fs.readdirSync(targetDir).length}`);

} catch (err) {
  console.error('Error copying images:', err);
}
