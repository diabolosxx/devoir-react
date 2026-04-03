import image2 from'../img/banner.jpg';
import image3 from '../img/portfolio/fresh-food.jpg';
import image4 from '../img/portfolio/restaurant-japonais.jpg';
import image5 from '../img/portfolio/espace-bien-etre.jpg';
import image6 from '../img/portfolio/seo.jpg';
import image7 from '../img/portfolio/coder.jpg';
import image8 from '../img/portfolio/screens.jpg';

const Portfolio = () => {
    return (
        <div>
            <header>
               <img class="img-fluid" src={image2} alt="portfolio-banner" /> 
            </header>
            <main>
                <h2 class="text-center mb-4">Portfolio</h2>
                <p class="text-center mb-5">Voici quelques-unes de mes réalisations.</p>
                <hr class=" w-50"/><br />
                <div class="container mb-5">
                    <div class="row row-cols-1 row-cols-md-3 g-4">
                        <div class="col">
                            <div class="card h-100 text-center box-survol">
                                <img src={image3} class="card-img-top" alt="project1" />
                                <div class="card-body">
                                    <h5 class="card-title   ">Fresh Food</h5>
                                    <p class="card-text">Site de vente des produits frais en ligne</p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        site realiser avec MySQL et PHP
                                    </div>
                                   
                                </div>
                            </div>
                        </div>
                        <div class="col">
                            <div class="card h-100 text-center box-survol">
                                <img src={image4} class="card-img-top" alt="project2" />
                                <div class="card-body">
                                    <h5 class="card-title"> Resterant Akira</h5>
                                    <p class="card-text">Site de vente des produits frais en ligne</p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        site realiser avec Wordpress
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col">
                            <div class="card h-100 text-center box-survol">
                                <img src={image5} class="card-img-top" alt="project3" />
                                <div class="card-body">
                                    <h5 class="card-title">Espace Bien-être</h5>
                                    <p class="card-text">Site de vente des produits frais en ligne</p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        site realiser avec laravel
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="container mb-5">
                    <div class="row row-cols-1 row-cols-md-3 g-4">
                        <div class="col">
                            <div class="card h-100 text-center box-survol">
                                <img src={image6} class="card-img-top" alt="project1" />
                                <div class="card-body">
                                    <h5 class="card-title   ">SEO</h5>
                                    <p class="card-text">Amelioration du référencement d'un site e-commerce </p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        Utilistaion des outis SEO
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col">
                            <div class="card h-100 text-center  box-survol">
                                <img src={image7} class="card-img-top" alt="project2" />
                                <div class="card-body">
                                    <h5 class="card-title">Creation d'une API</h5>
                                    <p class="card-text">creation d'une API RESTFULL public</p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        PHP - SYMPHONY
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col">
                            <div class="card h-100 text-center  box-survol">
                                <img src={image8} class="card-img-top" alt="project3" />
                                <div class="card-body">
                                    <h5 class="card-title">Maquette d'un site web</h5>
                                    <p class="card-text">creation d'un prototype d'un site </p>
                                    <a class="btn btn-primary boutton-survol" href="#" role="button">Voir le site</a>
                                    <div class="p-1 bg-secondary bg-opacity-10 border border-secondary rounded-start rounded-end mt-2">
                                        Realiser avec Figma
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        
        </div>

    )
}

export default Portfolio;