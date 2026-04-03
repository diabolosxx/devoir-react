

const Montion = () => {
    return (
        <div>
            <head>
                <title>Montion Légales</title>
                <meta  name="robots" content="noindex, nofollow"/>
            </head>
            <main>
                <h2 class="text-center mb-4">Montion Légales</h2>
                <hr class=" w-50"/><br />
                <div class="accordion text-center w-75 mx-auto" id="accordionExample">
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            Editeur de site
                        </button>
                        </h2>
                        <div id="collapseOne" class="accordion-collapse collapse show text-start" data-bs-parent="#accordionExample">
                        <div class="accordion-body">
                            <h5>John Doe</h5>
                            <address>40 rue laure dieblod 69009,Lyon France</address>
                            <p> 10 20 30 40 50</p>
                            <p>john.doe@example.com</p>
                        </div>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            Hebergeur
                        </button>
                        </h2>
                        <div id="collapseTwo" class="accordion-collapse collapse text-start" data-bs-parent="#accordionExample">
                        <div class="accordion-body">
                            <strong>Alwasedata </strong> 
                            <address> 91 rue de faubourg saint-Honore 75008,Paris </address>
                            <a href="https://www.alwasedata.com" target='_blank'>www.alwasedata.com</a>
                        </div>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            Credit
                        </button>
                        </h2>
                        <div id="collapseThree" class="accordion-collapse collapse text-start" data-bs-parent="#accordionExample">
                        <div class="accordion-body">
                            <strong>Credit</strong> 
                            <p>Ce site a été réalisé par Jhon Doe dans le cadre d'un projet de formation en développement 
                                web par le Centre europeen de formation</p>
                            <p>les images utilisées sont libres de droits et ont ete obtenues sur <a href="https://www.Pixabay.com" target='_blank'>Pixabay</a></p>
                            <p>les favicon de ce site sont des icônes créées par John Doe Jhon Doe icones erstellt von freepik-Flaticon</p>
                        </div>
                        </div>
                    </div>             
                </div>
                
             </main>
        </div>

    )
}

export default Montion;