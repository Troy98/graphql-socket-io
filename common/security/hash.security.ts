import argon2 from "argon2";

export const hashed = async ({ plainText }: { plainText: string }) => {
  try {
    const hashedValue = await argon2.hash(plainText, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 4,
    });
    return hashedValue;
  } catch (error) {
    console.error("Error hashing password:", error);
    throw new Error("Failed to hash password", { cause: { status: 500 } });
  }
};

export const compared = async ({ ciperText, plainText }: { ciperText: string; plainText: string }) => {
  try {
    return await argon2.verify(ciperText, plainText);
  } catch (error) {
    console.error("Error verifying password:", error);
    throw new Error("Failed to verify password", { cause: { status: 500 } });
  }
};
