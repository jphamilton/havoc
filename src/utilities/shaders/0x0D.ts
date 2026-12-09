// based on https://github.com/Blokatt/0x0D

export const Shader = {

    uniforms: {
        tDiffuse: { value: null },
        time: { value: 0 },
    },

    vertexShader: `
        varying vec2 vUv;

        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,

    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float time;

        varying vec2 vUv;

        const float fadeX = 255.0;
        const float fadeY = 255.0;
        const float pixelW = 0.0015625;
        const float pixelH = 0.0027;
        const float twoPi = 6.28318530718;
        const int blurRadius = 2;

        void main() {
            vec2 uv = vUv;
            float dist = distance(uv, vec2(0.5));
            vec4 src = texture2D(tDiffuse, uv);

            float roll = 1.0 + sin(mod(uv.y * 50.0 - time * 2.0, twoPi)) * 0.1;
            vec4 color = src * roll * src;

            vec4 glow = vec4(0.0);
            for (int y = -blurRadius; y <= blurRadius; y++) {
                for (int x = -blurRadius; x <= blurRadius; x++) {
                    glow += texture2D(tDiffuse, uv + vec2(float(x) * pixelW, float(y) * pixelH)) * 0.2;
                }
            }

            float scanline = min(0.4, ((sin(uv.y * 1800.0) / 1.4) + 1.0) / 5.0);
            float vignette = min(1.0, dist / 1.6);
            float glowPulse = 0.8 - 0.05 * sin(time);
            color = (color * 25.0 + glow * glowPulse) * (1.0 - scanline - vignette);

            float edge =
                min(uv.y * fadeY, 1.0) *
                min(uv.x * fadeX, 1.0) *
                min(fadeX - uv.x * fadeX, 1.0) *
                min(fadeY - uv.y * fadeY, 1.0);

            gl_FragColor = color * edge;
        }
    `,
};
