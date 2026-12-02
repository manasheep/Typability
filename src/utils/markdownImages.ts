import { dirname, isAbsolute, resolve } from '@tauri-apps/api/path';
import { convertFileSrc } from '@tauri-apps/api/tauri';

const EXTERNAL_IMAGE_SOURCE = /^(?![a-z]:[\\/])[a-z][a-z\d+.-]*:/i;

function decodeImagePath(path: string) {
    try {
        return decodeURIComponent(path);
    } catch {
        return path;
    }
}

export async function resolveMarkdownImageSource(
    documentPath: string | null,
    source: string
) {
    if (
        !documentPath ||
        EXTERNAL_IMAGE_SOURCE.test(source) ||
        source.startsWith('//')
    ) {
        return source;
    }

    const pathWithoutSuffix = source.split(/[?#]/, 1)[0];
    const decodedPath = decodeImagePath(pathWithoutSuffix);
    const imagePath = await isAbsolute(decodedPath)
        ? decodedPath
        : await resolve(await dirname(documentPath), decodedPath);

    return convertFileSrc(imagePath);
}
