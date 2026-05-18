// Importamos el cliente oficial desde el CDN usando módulos ESM
import { Conversation } from 'https://cdn.jsdelivr.net/npm/@elevenlabs/client@latest/+esm';

const botonLlamar = document.getElementById('boton-llamar');
const textoEstado = document.getElementById('texto-estado');
const indicadorEstado = document.getElementById('indicador-estado');

let conversacionActiva = null;

botonLlamar.addEventListener('click', async () => {
    // Si ya hay una llamada en curso, este mismo botón sirve para colgar
    if (conversacionActiva) {
        await conversacionActiva.endSession();
        conversacionActiva = null;
        
        botonLlamar.textContent = 'Timbrar a la finca';
        botonLlamar.classList.remove('colgar');
        textoEstado.textContent = 'Desconectado';
        indicadorEstado.className = 'punto rojo';
        return;
    }

    try {

        // Actualizamos la UI a estado "Conectando"
        textoEstado.textContent = 'Conectando llamada...';
        indicadorEstado.className = 'punto amarillo';
        botonLlamar.textContent = 'Iniciando...';
        botonLlamar.disabled = true;

        // Iniciamos la sesión con el agente de ElevenLabs
        conversacionActiva = await Conversation.startSession({
            agentId: 'agent_7801krkhqmejekcajpawtbm2n4zk', // <--- Solo la cadena de texto entre comillas
            onConnect: () => {
                textoEstado.textContent = 'En línea - Hable ahora';
                indicadorEstado.className = 'punto verde';
                botonLlamar.textContent = 'Colgar llamada';
                botonLlamar.classList.add('colgar');
                botonLlamar.disabled = false;
            },
            onDisconnect: () => {
                // Se ejecuta si tú cuelgas o si el bot ejecuta la función end_call del prompt
                conversacionActiva = null;
                textoEstado.textContent = 'Llamada finalizada';
                indicadorEstado.className = 'punto rojo';
                botonLlamar.textContent = 'Timbrar a la finca';
                botonLlamar.classList.remove('colgar');
                botonLlamar.disabled = false;
            },
            onError: (error) => {
                console.error("Error en la conexión:", error);
                textoEstado.textContent = 'Error de conexión';
                indicadorEstado.className = 'punto rojo';
                botonLlamar.textContent = 'Reintentar';
                botonLlamar.classList.remove('colgar');
                botonLlamar.disabled = false;
            }
        });

    } catch (error) {
        console.error("Error al acceder al micrófono:", error);
        textoEstado.textContent = 'Acceso a micrófono denegado';
        indicadorEstado.className = 'punto rojo';
        botonLlamar.disabled = false;
        botonLlamar.textContent = 'Timbrar a la finca';
    }
});