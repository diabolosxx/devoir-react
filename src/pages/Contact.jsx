

const Contact = () => {
    return (
        <div>
            <main>
                <h2 class="text-center mb-4">Contact</h2>
                <p class="text-center mb-5">Pour me contacter en vue d'un entretien ou d'une future collaboration,
                     merci de remplir le formulaire du contact</p>
                <hr class=" w-50"/><br />
                <section class="container text-start border shadow-sm p-3 mb-5 bg-body-tertiary rounded mt-4 w-75 p-3">
                    <div class="row row-cols-1 row-cols-md-2 g-4">
                        <article >
                        <h3>Formulaire de contact</h3>
                        <form>
                            <div class="mb-3">
                                <label for="name" class="form-label"></label>
                                <input type="text" class="form-control" id="name" required placeholder='Votre Nom' />
                            </div>
                            <div class="mb-3">
                                <label for="email" class="form-label"></label>
                                <input type="email" class="form-control" required placeholder='Votre Adresse Mail' id="email"  />
                            </div>
                            <div class="mb-3">
                                <label for="telephone" class="form-label"></label>
                                <input type="telephone" class="form-control" required placeholder='Votre Numéro de Téléphone' id="telephone" />
                            </div>
                              <div class="mb-3">
                                <label for="subject" class="form-label"></label>
                                <input type="text" class="form-control" id="subject" required placeholder='Sujet' />
                            </div>
                            <div class="mb-3">
                                <label for="message" class="form-label"></label>
                                <textarea class="form-control" id="message" rows="4" required placeholder='Votre Message'></textarea>
                            </div>
                            <div class="d-flex  justify-content-center">
                                <button type="submit" class="btn btn-primary p-1.5 m-3">Envoyer</button>
                            </div>
                        </form>
                        </article>
                        <article >
                            <h3>Informations de contact</h3>
                            <h5>John Doe</h5>
                            <address>40 rue laure dieblod 69009,Lyon France</address>
                            <p> 10 20 30 40 50</p>
                            <p>john.doe@example.com</p>
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.627152462177!2d4.
                                        796403976122984!3d45.77866197108085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.
                                        1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebo
                                        ld%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1775072329603!5m2!1sfr!2sfr" 
                                        width="100%" height="400" style={{border:0}} allowfullscreen="" loading="lazy"
                                         referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </article>
                    </div>
                </section>
            </main>
            
        </div>

    )
}

export default Contact;