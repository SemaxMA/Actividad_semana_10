const cheerio = require('cheerio');

class CheerioService {
    async extraerDatos(htmlContenido) {
        if (!htmlContenido || htmlContenido.trim() === "") {
            throw new Error('El contenido HTML está vacío o es inválido');
        }

        const $ = cheerio.load(htmlContenido);
        const listaProductos = [];

        $('.producto').each((index, elemento) => {
            const nombre = $(elemento).find('.nombre').text().trim();
            const precio = $(elemento).find('.precio').text().trim();
            const stock = $(elemento).find('.stock').text().trim();

            if (nombre && precio) {
                listaProductos.push({
                    id: index + 1,
                    item: nombre,
                    valor: precio,
                    disponibilidad: stock || 'No especificado'
                });
            }
        });

        return listaProductos;
    }
}

module.exports = new CheerioService();