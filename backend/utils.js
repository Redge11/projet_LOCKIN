// utils.js — Chiffrement / déchiffrement des mots de passe (AES-256-GCM)
// Format stocké en base : "iv:tag:data" (tout en hexadécimal)

const crypto = require('crypto');

// La clé dérive de SECRET_KEY (fichier .env — jamais commité, voir .gitignore)
const SECRET = process.env.SECRET_KEY || 'dev-secret-lockin-a-changer';
const KEY = crypto.createHash('sha256').update(SECRET).digest();

function encrypt(plain) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY, iv);
  const data = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv.toString('hex'), tag.toString('hex'), data.toString('hex')].join(':');
}

function decrypt(stored) {
  const [ivHex, tagHex, dataHex] = stored.split(':');
  const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  return Buffer.concat([
    decipher.update(Buffer.from(dataHex, 'hex')),
    decipher.final(),
  ]).toString('utf8');
}

module.exports = { encrypt, decrypt };
