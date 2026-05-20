const cheerioService = require('../services/cheerioService');

const htmlDePrueba = `
    <html>
        <body>
            <div class="producto">
                <h2 class="nombre">Teclado Mecánico RGB</h2>
                <span class="precio">$45.000</span>
                <span class="stock">12 unidades</span>
            </div>
            <div class="producto">
                <h2 class="nombre">Mouse Gamer 26000 DPI</h2>
                <span class="precio">$25.000</span>
                <span class="stock">Agotado</span>
            </div>
        </body>
    </html>
`;

exports.obtenerDatosScraping = async (req, res) => {
    try {
        const datos = await cheerioService.extraerDatos(htmlDePrueba);

        if (datos.length === 0) {
            return res.status(404).json({ 
                codigo: 404, 
                mensaje: 'No se encontraron productos con los selectores utilizados.' 
            });
        }

        return res.status(200).json({
            estado: "exitoso",
            total_items: datos.length,
            productos: datos
        });

    } catch (error) {
        return res.status(500).json({ 
            codigo: 500, 
            mensaje: 'Error interno en el servidor', 
            error: error.message 
        });
    }
};