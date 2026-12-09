// based on https://github.com/Blokatt/0x0D
// vertex is PixiJS v8's default filter vertex

export const Shader = {

    vertex: `
        in vec2 aPosition;
        out vec2 vTextureCoord;

        uniform vec4 uInputSize;
        uniform vec4 uOutputFrame;
        uniform vec4 uOutputTexture;

        vec4 filterVertexPosition( void )
        {
            vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;

            position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
            position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

            return vec4(position, 0.0, 1.0);
        }

        vec2 filterTextureCoord( void )
        {
            return aPosition * (uOutputFrame.zw * uInputSize.zw);
        }

        void main(void)
        {
            gl_Position = filterVertexPosition();
            vTextureCoord = filterTextureCoord();
        }
    `,

    fragment: `
        in vec2 vTextureCoord;
        out vec4 finalColor;

        uniform sampler2D uTexture;
        uniform float time;

        const float fadeX = 255.0;
        const float fadeY = 255.0;
        const float pixelW = 0.0015625;
        const float pixelH = 0.0027;
        const float twoPi = 6.28318530718;
        const int blurRadius = 2;

        void main() {
            vec2 uv = vTextureCoord;
            float dist = distance(uv, vec2(0.5));
            vec4 src = texture(uTexture, uv);

            float roll = 1.0 + sin(mod(uv.y * 50.0 - time * 2.0, twoPi)) * 0.1;
            vec4 color = src * roll * src;

            vec4 glow = vec4(0.0);
            for (int y = -blurRadius; y <= blurRadius; y++) {
                for (int x = -blurRadius; x <= blurRadius; x++) {
                    glow += texture(uTexture, uv + vec2(float(x) * pixelW, float(y) * pixelH)) * 0.2;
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

            finalColor = color * edge;
        }
    `
};
