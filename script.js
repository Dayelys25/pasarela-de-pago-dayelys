// --- 1. DATOS DE CREDENCIALES (Se mantienen) ---
// const VALID_USERNAME = 'usuario';
// const VALID_PASSWORD = 'password123'; 

// --- 2. SELECTORES DEL DOM (Añadimos selectores de la modal) ---
const paymentForm = document.getElementById('payment-form');
const cardNumberInput = document.getElementById('card-number');

// NUEVOS SELECTORES PARA LA MODAL
const paymentModal = document.getElementById('payment-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const closeButton = document.querySelector('.close-button');
const modalMessage = document.getElementById('modal-message');

// --- FUNCIÓN PARA ABRIR Y CERRAR MODAL ---
function openModal(message) {
    modalMessage.innerHTML = message;
    paymentModal.classList.remove('hidden-modal');
}

function closeModal() {
    paymentModal.classList.add('hidden-modal');
    paymentForm.reset(); // Limpiar el formulario al cerrar
}

// ASIGNAR EVENTOS DE CIERRE
modalCloseBtn.addEventListener('click', closeModal);
closeButton.addEventListener('click', closeModal);
// Opcional: Cerrar al hacer clic en el overlay
paymentModal.addEventListener('click', (e) => {
    if (e.target === paymentModal) {
        closeModal();
    }
});


// --- 4. FUNCIÓN CENTRAL DE PAGO (MODIFICADA) ---
function handlePayment(event) {
    event.preventDefault(); 

    const cardNumber = cardNumberInput.value.replace(/\s/g, '');
    
    // Validación básica
    if (cardNumber.length !== 16 || isNaN(cardNumber)) {
        alert('Error: El número de tarjeta debe tener 16 dígitos numéricos.');
        return;
    }

    // Preparar el botón para la simulación
    const payButton = document.getElementById('pay-button');
    payButton.textContent = 'Procesando...';
    payButton.disabled = true;

    // SIMULACIÓN DE PAGO (2 segundos)
    setTimeout(() => {
        // Mensaje de éxito
        const successMessage = 'Tu transacción de <span style="color: var(--accent-color); font-weight: bold;">$149.99 USD</span> ha sido procesada correctamente.';
        
        openModal(successMessage);
        
        // Restaurar el botón
        payButton.textContent = 'Confirmar y Pagar';
        payButton.disabled = false;
        
    }, 2000); 
}

// --- 5. ASIGNACIÓN DE EVENTOS (Se mantiene) ---
paymentForm.addEventListener('submit', handlePayment);
cardNumberInput.addEventListener('input', formatCardNumber);
// ... (Aquí se incluye la función formatCardNumber si no está ya en el archivo)
function formatCardNumber(event) {
    let input = event.target.value.replace(/\s/g, ''); 
    let formatted = '';
    for (let i = 0; i < input.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += ' ';
        }
        formatted += input[i];
    }
    event.target.value = formatted;
}