import { describe, it, expect } from "vitest";

import {
  encryptToFragment,
  decryptFromFragment,
  parseFragment,
} from "../../public/ugr/src/share/shareCrypto.js";

// Auditoría S02: el enlace cifrado de `/ugr` usa AES-GCM y PBKDF2 (vía
// `backup/crypto.js`). Se fija aquí el contrato del formato `v1` y que un
// fragmento corrupto, con otra versión o desproporcionado se rechace sin
// intentar descifrar.

const PREFIX = "#data=";

/** Fragmento completo, tal y como viaja en la URL. */
async function fragmento(plain, passphrase) {
  return PREFIX + (await encryptToFragment(plain, passphrase));
}

describe("shareCrypto · enlace cifrado", () => {
  it("cifra y descifra ida y vuelta con la misma frase", async () => {
    const plain = JSON.stringify({ v: 1, selectedSubjects: { FFT: true } });
    const fragment = await fragmento(plain, "frase-segura");
    expect(fragment.startsWith("#data=v1.")).toBe(true);
    expect(await decryptFromFragment(fragment, "frase-segura")).toBe(plain);
  });

  it("cada cifrado usa salt e IV nuevos", async () => {
    const a = (await fragmento("mismo texto", "frase")).slice(PREFIX.length);
    const b = (await fragmento("mismo texto", "frase")).slice(PREFIX.length);
    expect(a).not.toBe(b);
    const [va, sa, ia] = a.split(".");
    const [vb, sb, ib] = b.split(".");
    expect(va).toBe("v1");
    expect(vb).toBe("v1");
    expect(sa).not.toBe(sb);
    expect(ia).not.toBe(ib);
  });

  it("con otra frase falla como BAD_PASSPHRASE", async () => {
    const fragment = await fragmento("secreto", "buena");
    await expect(decryptFromFragment(fragment, "mala")).rejects.toThrow("BAD_PASSPHRASE");
  });

  it("un criptograma manipulado no autentica", async () => {
    const fragment = await fragmento("secreto", "buena");
    const parts = fragment.slice(PREFIX.length).split(".");
    const last = parts[3];
    const cambiado = (last[0] === "A" ? "B" : "A") + last.slice(1);
    await expect(
      decryptFromFragment(PREFIX + [...parts.slice(0, 3), cambiado].join("."), "buena"),
    ).rejects.toThrow("BAD_PASSPHRASE");
  });

  it("acepta el fragmento con o sin # y parsea salt, IV y datos", async () => {
    const fragment = await fragmento("hola", "frase");
    for (const raw of [fragment, fragment.slice(1)]) {
      const parsed = parseFragment(raw);
      expect(parsed).not.toBeNull();
      expect(parsed.version).toBe("v1");
      expect(parsed.salt).toHaveLength(16);
      expect(parsed.iv).toHaveLength(12);
      expect(parsed.data.length).toBeGreaterThanOrEqual(17);
    }
  });

  it("rechaza versión, forma, base64 o longitudes inválidas", async () => {
    const fragment = await fragmento("hola", "frase");
    const [version, salt, iv, data] = fragment.slice(PREFIX.length).split(".");

    expect(parseFragment(null)).toBeNull();
    expect(parseFragment("")).toBeNull();
    expect(parseFragment("#other=1")).toBeNull();
    expect(parseFragment(`#data=v2.${salt}.${iv}.${data}`)).toBeNull();
    expect(parseFragment(`#data=v1.${salt}.${iv}`)).toBeNull();
    expect(parseFragment(`#data=v1.${salt}.${iv}.${data}.extra`)).toBeNull();
    expect(parseFragment(`#data=v1.${salt}!@.${iv}.${data}`)).toBeNull();
    expect(parseFragment(`#data=v1.AAAA.${iv}.${data}`)).toBeNull();
    expect(parseFragment(`#data=v1.${salt}.AAAA.${data}`)).toBeNull();
    expect(parseFragment(`#data=v1.${salt}.${iv}.AAAA`)).toBeNull();
  });

  it("rechaza un fragmento desproporcionado antes de decodificarlo", () => {
    const gigante = `#data=v1.${"A".repeat(23)}.${"A".repeat(16)}.${"A".repeat(256 * 1024)}`;
    expect(parseFragment(gigante)).toBeNull();
  });
});
