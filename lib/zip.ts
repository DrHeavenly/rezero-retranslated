import { crc32, deflateRawSync } from "node:zlib";

export type ZipFile = { path: string; data: string | Buffer; store?: boolean };

/** A plain ZIP archive, with files in the order given. `store` leaves a file uncompressed. */
export function zip(files: ZipFile[]): Buffer {
  const parts: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;
  for (const file of files) {
    const name = Buffer.from(file.path);
    const raw = Buffer.from(file.data as string);
    const body = file.store ? raw : deflateRawSync(raw, { level: 9 });

    // The fields shared by a file's own header and its directory entry.
    const fields = Buffer.alloc(26);
    fields.writeUInt16LE(20, 0); // version needed
    fields.writeUInt16LE(0x0800, 2); // UTF-8 names
    fields.writeUInt16LE(file.store ? 0 : 8, 4);
    fields.writeUInt16LE(0x21, 8); // 1 January 1980, so the same text gives the same file
    fields.writeUInt32LE(crc32(raw), 10);
    fields.writeUInt32LE(body.length, 14);
    fields.writeUInt32LE(raw.length, 18);
    fields.writeUInt16LE(name.length, 22);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    fields.copy(entry, 6);
    entry.writeUInt32LE(offset, 42);
    directory.push(entry, name);

    parts.push(Buffer.from("PK\x03\x04", "latin1"), fields, name, body);
    offset += 4 + fields.length + name.length + body.length;
  }
  const listing = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(listing.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, listing, end]);
}
