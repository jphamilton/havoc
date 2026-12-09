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

        float fadeX = 255.; //16. * .2;
        float fadeY = 255.; //16. * .2;
        const float pW = .0015625;
        const float pH = .0027;
        const float tPi = 6.28318530718;
        const int blurSize = 2;

        void main() {

            vec2 coords = vTextureCoord;
            float dist = distance(coords, vec2(.5, .5));
            vec4 color = texture(uTexture, vec2(coords.x, coords.y));

            vec4 col2;
            col2 = color * (1. + sin(mod(coords.y * 50. - time * 2., tPi)) * .1) * color;

            vec4 boxBlur = vec4(0., 0., 0., 0.);
            for (int _y = -blurSize; _y <= blurSize; _y++) {
                for (int _x = -blurSize; _x <= blurSize; _x++){
                    boxBlur += texture(uTexture, vec2(coords.x + float(_x) * pW, coords.y + float(_y) * pH)) * .2;
                }
            }

            col2 = ((col2 * 25. + boxBlur * (.8 - .05 * sin(time))) * (1. - min(.4, (((sin(coords.y * 1800.) / 1.4) + 1.) / 5.)) - min(1., dist / 1.6)));
            finalColor = col2 * ((min(coords.y * fadeY, 1.)) * min(coords.x * fadeX, 1.) * (min((1. * fadeX) - coords.x * fadeX , 1.)) * (min((1. * fadeY) - coords.y * fadeY , 1.)));
        }
    `
};
