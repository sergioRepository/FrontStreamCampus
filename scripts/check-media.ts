// Auto-chequeo rápido: node scripts/check-media.ts
import assert from 'node:assert/strict'
import { formatDuracion, youtubeId } from '../src/lib/media.ts'

assert.equal(youtubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10'), 'dQw4w9WgXcQ')
assert.equal(youtubeId('https://youtu.be/dQw4w9WgXcQ?si=x'), 'dQw4w9WgXcQ')
assert.equal(youtubeId('https://m.youtube.com/shorts/abc_123'), 'abc_123')
assert.equal(youtubeId('https://www.youtube.com/embed/abc-123'), 'abc-123')
assert.equal(youtubeId('https://example.com/video.mp4'), null)
assert.equal(youtubeId('no es url'), null)
assert.equal(formatDuracion(5), '0:05')
assert.equal(formatDuracion(754), '12:34')
assert.equal(formatDuracion(3661), '1:01:01')
console.log('media ok')
