package com.brightforth.messenger.utils;

import java.io.BufferedInputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.InputStream;

/**
 * Reads how long an MP4 or MOV video lasts from the header of the file, without decoding any of it.
 * Phones and most cameras make these. For any other kind of file, or one that cannot be read, the answer is null.
 */
public final class VideoLength {

    private VideoLength() {
    }

    /** The length in seconds, or null when it cannot be told from the header. */
    public static Double seconds(InputStream raw) {
        try (DataInputStream in = new DataInputStream(new BufferedInputStream(raw, 1 << 16))) {
            return scan(in, Long.MAX_VALUE, 0);
        } catch (IOException | RuntimeException e) {
            return null;
        }
    }

    private static Double scan(DataInputStream in, long limit, int depth) throws IOException {
        long used = 0;
        while (limit - used >= 8) {
            long size = in.readInt() & 0xFFFFFFFFL;
            byte[] name = new byte[4];
            in.readFully(name);
            long header = 8;
            if (size == 1) {
                size = in.readLong();
                header = 16;
            }
            if (size == 0 || size < header) return null;   // runs to the end of the file, or is not a box
            long payload = size - header;
            String type = new String(name, java.nio.charset.StandardCharsets.ISO_8859_1);
            if (type.equals("moov") && depth == 0) {
                Double inside = scan(in, payload, depth + 1);
                if (inside != null) return inside;
            } else if (type.equals("mvhd") && depth == 1) {
                return movieHeader(in);
            } else {
                in.skipNBytes(payload);
            }
            used += size;
            if (type.equals("moov") && depth == 0) return null;   // the header was read and held no length
        }
        return null;
    }

    private static Double movieHeader(DataInputStream in) throws IOException {
        int version = in.readUnsignedByte();
        in.skipNBytes(3);
        long scale;
        long length;
        if (version == 1) {
            in.skipNBytes(16);
            scale = in.readInt() & 0xFFFFFFFFL;
            length = in.readLong();
        } else {
            in.skipNBytes(8);
            scale = in.readInt() & 0xFFFFFFFFL;
            length = in.readInt() & 0xFFFFFFFFL;
        }
        if (scale <= 0 || length < 0) return null;
        return length / (double) scale;
    }
}
