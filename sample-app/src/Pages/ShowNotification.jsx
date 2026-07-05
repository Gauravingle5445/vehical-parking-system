import Swal from 'sweetalert2';
export const notification= (message) => {
    Swal.fire({
      text: message , // The message body
      confirmButtonText: "OK",     // The button text
      confirmButtonColor: '#3085d6', // Optional: Custom button color
      width: '300px',    
      padding: '1.5rem 1rem',             // Optional: Adjusts internal spacing
    });
}