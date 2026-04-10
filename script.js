
class NotificacionBtn extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
        <style>
            .whatsapp {
                background: #25D366;
                color: white;
                border-radius: 5px;
                border: 2px solid #25D366;
                padding: 10px;
                cursor: pointer;
            }
            .instagram {
                background: #E13069;
                color: white;
                border-radius: 5px;
                border: 2px solid #E13069;
                padding: 10px;
                cursor: pointer;
            }
            .facebook {
                background: #1877f2;
                color: white;
                border-radius: 5px;
                border: 2px solid #1877f2;
                padding: 10px;
                cursor: pointer;
            }
            
            #notification {
                background: #f1f1f1;
                border: 1px solid #ccc;
                padding: 10px;
                margin-top: 600px;
                display: none;
                height: 100px;
                width: 300px;
                position: fixed;
                right: 50%;
                transform: translateX(275%);
            }
        </style>

        <button id="whatsapp" class="whatsapp"> Whatsapp </button>
        <button id="instagram" class="instagram"> Instagram </button>
        <button id="facebook" class="facebook"> Facebook </button>

        <div id="notification">
            <p>
                Tienes un mensaje en tu bandeja de entrada.
            </p>
        </div>
        `;
    }
    connectedCallback() {
        const whatsapp = this.shadowRoot.querySelector("#whatsapp");
        const instagram = this.shadowRoot.querySelector("#instagram");
        const facebook = this.shadowRoot.querySelector("#facebook");
        const notification = this.shadowRoot.querySelector("#notification");
        

        const ocultarNotificacion = () => {
            setTimeout(() => {
                notification.style.display = "none";
            }, 2000); 
        };

        whatsapp.addEventListener('click', () => {
            notification.style.display = "grid";
            notification.style.background = " #77d198";
            notification.innerHTML = "<p> <img src='https://unavatar.io/instagram/leomessi' style='width: 50px; height: 50px;'> Tienes un mensaje en tu bandeja de entrada de Whatsapp. </p>";
            ocultarNotificacion();
        });
        
        instagram.addEventListener('click', () => {
            notification.style.display = "grid";
            notification.style.background = " #e07698";
            notification.innerHTML = "<p> <img src='https://unavatar.io/instagram/cristiano' style='width: 50px; height: 50px;'> Tienes un mensaje en tu bandeja de entrada de Instagram.  </p>";
            ocultarNotificacion();
        });
        
        facebook.addEventListener('click', () => {
            notification.style.display = "grid";
            notification.style.background = " #7cb0f4";
            notification.innerHTML = "<p> <img src='https://unavatar.io/instagram/cristiano' style='width: 50px; height: 50px;'>  Tienes un mensaje en tu bandeja de entrada de Facebook. </p>";
            ocultarNotificacion();
        });
    }
}

customElements.define("btn-notificacion", NotificacionBtn)
