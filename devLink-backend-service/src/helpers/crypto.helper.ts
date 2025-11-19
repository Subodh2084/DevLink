import crypto from "crypto";

class CryptoHelper {
  private defaultAlgorithm: string;

  constructor() {
    this.defaultAlgorithm = "aes-256-cbc";
  }

  private createCipherText(key: Buffer, iv: Buffer): crypto.Cipheriv {
    return crypto.createCipheriv(this.defaultAlgorithm, key, iv);
  }

  private createDecipherText(key: Buffer, iv: Buffer): crypto.Decipheriv {
    return crypto.createDecipheriv(this.defaultAlgorithm, key, iv);
  }

  public encryptKeys(text: string = "user") {
    const key = crypto.randomBytes(32);
    const iv = crypto.randomBytes(16);

    const cipher = this.createCipherText(key, iv);
    let encryptedText = cipher.update(text, "utf-8", "hex");
    encryptedText += cipher.final("hex");

    return {
      encryptedData: encryptedText,
      iv: iv.toString("hex"),
      key: key.toString("hex"),
    };
  }

  public decryptKeys(
    encryptedData: string,
    ivHex: string,
    keyHex: string
  ): string {
    const iv = Buffer.from(ivHex, "hex");
    const key = Buffer.from(keyHex, "hex");

    const decipher = this.createDecipherText(key, iv);
    let decrypted = decipher.update(encryptedData, "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted;
  }
}

const getCryptoInstances = (): CryptoHelper => {
  return new CryptoHelper();
};

export default getCryptoInstances;
