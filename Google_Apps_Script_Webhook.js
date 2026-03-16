/**
 * BE/WEBHOOK PARA GOOGLE SHEETS PARA APLICACIÓN ESTÁTICA PWA
 * ==========================================================
 * Este script convierte cualquier Hoja de Cálculo de Google (Google Sheet) 
 * en una Base de Datos Gratuita que recibe peticiones POST desde aplicaciones estáticas.
 *
 * [INSTRUCCIONES DE USO PARA EL ADMINISTRADOR DE OKUNE]
 * 1. Ve a tu Google Drive y crea un nuevo archivo de hoja de cálculo (Google Sheets).
 * 2. Ponle nombre, por ejemplo: "Base de Datos Gafetes".
 * 3. En el menú superior, ve a "Extensiones" -> "Apps Script".
 * 4. Se abrirá un editor de código. Borra todo lo que haya allí y PEGA todo este código completo.
 * 5. Guarda el archivo con el ícono de Disquete (o Cmd+S).
 * 6. Arriba a la derecha, dale click al botón azul "Implementar" (Deploy) -> "Nueva implementación".
 * 7. En "Seleccionar tipo", dale al engrane y elige "Aplicación Web" (Web App).
 * 8. MUY IMPORTANTE:
 *      - Ejecutar como: "Yo" (tu correo).
 *      - Quién tiene acceso: "Cualquier persona" (Anyone - esto permite que los celulares sin cuenta de google manden datos).
 * 9. Dale a "Implementar". Te pedirá autorizar permisos de tu cuenta de Google, concédelos (Avanzado -> Ir a...).
 * 10. ¡LISTO! Copia la URL que te da al final (termina con /exec). Esa es tu "URL de Sincronización" 
 *     que debes pegar dentro de la página de Configuración en el Scanner desde cada celular.
 */

function doPost(e) {
    try {
        // 1. Abrimos la hoja activa (la primera pestaña del Excel)
        var doc = SpreadsheetApp.getActiveSpreadsheet();
        var sheet = doc.getSheets()[0];

        // 2. Revisamos los Headers de la primera fila. Si está vacía, los creamos mágicamente.
        var headersRange = sheet.getRange(1, 1, 1, sheet.getLastColumn() || 1);
        var headers = headersRange.getValues()[0];

        if (sheet.getLastRow() === 0) {
            // Creamos los encabezados si la tabla es nueva
            var newHeaders = ["ID Escaneo", "Fecha y Hora (Local)", "ID Sesión/Puerta", "Nombre Sesión", "Datos del Gafete (QR)", "Es Staff"];
            sheet.getRange(1, 1, 1, newHeaders.length).setValues([newHeaders]);

            // Le damos formato bonito a los encabezados
            var range = sheet.getRange("A1:F1");
            range.setBackground("#0F2441"); // Color Azul OKUNE
            range.setFontColor("#FFFFFF");
            range.setFontWeight("bold");
        }

        // 3. Leemos e interpretamos los datos enviados por la App Movil (JSON Payload)
        if (!e || !e.postData || !e.postData.contents) {
            return responseCors({ status: "error", message: "No data received" });
        }

        var data = JSON.parse(e.postData.contents);

        // 4. Preparamos el renglón con la información ordenada
        var newRow = [
            data.id || "N/A",
            data.timestamp || new Date().toISOString(),
            data.sessionId || "N/A",
            data.sessionName || "N/A",
            data.qrData || "N/A",
            data.isStaff ? "SÍ" : "NO"
        ];

        // 5. Inyectamos la fila hasta abajo de la hoja de cálculo
        sheet.appendRow(newRow);

        // Devolvemos Status 200 de Éxito al Celular (CORS Configurado)
        return responseCors({ status: "success", data: "Data saved successfully" });

    } catch (error) {
        // En caso de que algo explote internamente en Google
        return responseCors({ status: "error", message: error.toString() });
    }
}

/**
 * Función indispensable para que Google le permita a React enviar datos 
 * sin bloquearlo por "Cross-Origin Resource Sharing" (CORS).
 */
function responseCors(data) {
    var output = ContentService.createTextOutput(JSON.stringify(data));
    output.setMimeType(ContentService.MimeType.JSON);
    return output;
}
