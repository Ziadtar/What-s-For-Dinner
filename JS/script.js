var def = {
  btn: document.querySelector(".J-btn"),
  main: document.querySelector(".main-caption"),
  mini: document.querySelector(".mini"),
  reviews: document.querySelector(".reviews"),
  ingredients: document.getElementById("ingredients"),
  instructions: document.getElementById("instructions"),
  nutrition: document.getElementById("nutrition"),
  Chef: document.getElementById("Chef"),
  time: document.getElementById("time"),
  photo: document.querySelector(".photo"),
};

const recipes = [
  {
    title: `    <h1>Chicken Stir-Fry</h1>
                <p>Quick and healthy stir-fry with colorful vegetables</p>`,
    mini: ` <span class="colored level">Easy</span>
            <span class="colored country">Asian</span>`,
    ing: `  <div>
                    <span class="in-number">1</span>
                    <p class="d-inline-block in-detalis">
                      500g chicken breast, sliced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">2</span>
                    <p class="d-inline-block in-detalis">
                      2 bell peppers, sliced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">3</span>
                    <p class="d-inline-block in-detalis">
                      1 broccoli head, florets
                    </p>
                  </div>
                  <div>
                    <span class="in-number">4</span>
                    <p class="d-inline-block in-detalis">
                      2 carrots, julienned
                    </p>
                  </div>
                  <div>
                    <span class="in-number">5</span>
                    <p class="d-inline-block in-detalis">
                      3 tablespoons soy sauce
                    </p>
                  </div>
                  <div>
                    <span class="in-number">6</span>
                    <p class="d-inline-block in-detalis">
                      2 tablespoons oyster sauce
                    </p>
                  </div>
                  <div>
                    <span class="in-number">7</span>
                    <p class="d-inline-block in-detalis">
                      1 tablespoon sesame oil
                    </p>
                  </div>
                  <div>
                    <span class="in-number">8</span>
                    <p class="d-inline-block in-detalis">
                      2 cloves garlic, minced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">9</span>
                    <p class="d-inline-block in-detalis">
                      Fresh ginger, grated
                    </p>
                  </div>`,
    ins: `<div class="ms-5">
                    <span class="instructions-number d-inline-block rounded-4"
                      >1</span
                    >
                    <p class="d-inline-block instructions-detalis">
                      Mix soy sauce, oyster sauce, and sesame oil for the sauce.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >2</span
                    >
                    <p class="d-inline-block instructions-detalis">
                      Heat wok over high heat with oil. Cook chicken until
                      golden, remove and set aside.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >3</span
                    >
                    <p class="d-inline-block instructions-detalis">
                      Add more oil if needed. Stir-fry garlic and ginger for 30
                      seconds.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >4</span
                    >
                    <p class="d-inline-block instructions-detalis">
                      Add vegetables, starting with hardest ones (carrots,
                      broccoli). Cook for 3-4 minutes.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >5
                    </span>
                    <p class="d-inline-block instructions-detalis">
                      Return chicken to wok, add bell peppers and sauce. Toss
                      for 2 minutes.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >6</span
                    >
                    <p class="d-inline-block instructions-detalis">
                      Serve immediately over steamed rice or noodles.
                    </p>
                  </div>`,
    nut: `<div
                    class="row mt-3 d-flex justify-content-between w-nutrition ms-auto me-auto">
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block r-color p-2 rounded-3 me-2"
                            ><i class="fas fa-fire"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">Calories</p>
                        </div>
                        <div class="kcal">
                          <p>320 kcal</p>
                        </div>
                      </div>
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block y-color p-2 rounded-3 me-2"
                            ><i class="fa-solid fa-wheat-awn"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">
                            Carbohydrates
                          </p>
                        </div>
                        <div class="kcal">
                          <p>18g</p>
                        </div>
                      </div>
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block g-color p-2 rounded-3 me-2"
                            ><i class="fas fa-seedling"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">Fiber</p>
                        </div>
                        <div class="kcal">
                          <p>5g</p>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block b-color p-2 rounded-3 me-2"
                            ><i class="fas fa-dumbbell"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">Protein</p>
                        </div>
                        <div class="kcal">
                          <p>34g</p>
                        </div>
                      </div>
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block db-color p-2 rounded-3 me-2"
                            ><i class="fa-solid fa-droplet"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">Fat</p>
                        </div>
                        <div class="kcal">
                          <p>12g</p>
                        </div>
                      </div>
                      <div
                        class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span
                            class="d-inline-block p-color p-2 rounded-3 me-2"
                            ><i class="fas fa-cube"></i
                          ></span>
                          <p class="d-inline-block N-nutrition">Sodium</p>
                        </div>
                        <div class="kcal">
                          <p>820mg</p>
                        </div>
                      </div>
                    </div>
                  </div>`,
    Che: `  <div class="Chef mt-3 p-3 rounded-4">
                    <span class="d-inline-block rounded-circle"
                      ><i class="fas fa-check"></i
                    ></span>
                    <p class="d-inline-block">
                      Don't overcook shrimp - they cook very quickly
                    </p>
                  </div>
                  <div class="Chef mt-4 p-3 rounded-4">
                    <span class="d-inline-block rounded-circle"
                      ><i class="fas fa-check"></i
                    ></span>
                    <p class="d-inline-block">
                      Use good quality white wine for best flavor
                    </p>
                  </div>
                  <div class="Chef mt-4 p-3 rounded-4">
                    <span class="d-inline-block rounded-circle"
                      ><i class="fas fa-check"></i
                    ></span>
                    <p class="d-inline-block">
                      Toss pasta in sauce for maximum flavor absorption
                    </p>
                  </div>
                  <div class="Chef mt-4 p-3 rounded-4">
                    <span class="d-inline-block rounded-circle"
                      ><i class="fas fa-check"></i
                    ></span>
                    <p class="d-inline-block">
                      Add extra lemon for bright, fresh taste
                    </p>
                  </div>`,
    reviews: `  <span class="ms-3 align-self-center"
                  ><i class="fas fa-star gold"></i
                ></span>
                <span class="align-self-center ms-3 me-3">4.5</span>
                <span class="align-self-center" style="color: #6a7282"
                  >(324 reviews)</span`,
    time: `     <div class="mt-3">
                  <span class="clock"><i class="fas fa-clock"></i></span>
                  <p class="prep">Prep Time</p>
                  <p class="time">15 min</p>
                </div>
                <div class="mt-3">
                  <span class="burner"><i class="fas fa-fire-burner"></i></span>
                  <p class="prep">Cook Time</p>
                  <p class="time">15 min</p>
                </div>
                <div class="mt-3">
                  <span class="users"><i class="fas fa-users"></i></span>
                  <p class="prep">Servings</p>
                  <p class="time">4 people</p>
                </div>`,
    photo: `url(./img/photo-1603133872878-684f208fb84b.avif)`,
  },
  {
    title: `    <h1>Spaghetti Carbonara</h1>
                <p>Creamy Italian pasta with pancetta and Parmesan</p>`,
    mini: ` <span class="colored level">Medium</span>
            <span class="colored country">Italian</span>`,
    ing: `  <div>
                    <span class="in-number">1</span>
                    <p class="d-inline-block in-detalis">
                      400g spaghetti
                    </p>
                  </div>
                  <div>
                    <span class="in-number">2</span>
                    <p class="d-inline-block in-detalis">
                      150g pancetta, diced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">3</span>
                    <p class="d-inline-block in-detalis">
                      2 large eggs
                    </p>
                  </div>
                  <div>
                    <span class="in-number">4</span>
                    <p class="d-inline-block in-detalis">
                      50g grated Parmesan
                    </p>
                  </div>
                  <div>
                    <span class="in-number">5</span>
                    <p class="d-inline-block in-detalis">
                      2 cloves garlic, minced
                    </p>
                  </div>`,
    ins: `<div class="ms-5">
                    <span class="instructions-number d-inline-block rounded-4"
                      >1</span>
                    <p class="d-inline-block instructions-detalis">
                      Cook spaghetti according to package instructions.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >2</span>
                    <p class="d-inline-block instructions-detalis">
                      Fry pancetta until crisp, then remove from heat.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >3</span>
                    <p class="d-inline-block instructions-detalis">
                      Beat eggs and Parmesan together in a bowl.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4"
                      >4</span>
                    <p class="d-inline-block instructions-detalis">
                      Toss pasta with pancetta and garlic, then remove from heat and mix with egg mixture.
                    </p>
                  </div>`,
    nut: `<div
                    class="row mt-3 d-flex justify-content-between w-nutrition ms-auto me-auto">
                      <div class="col-md-6">
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block r-color p-2 rounded-3 me-2"><i class="fas fa-fire"></i></span>
                            <p class="d-inline-block N-nutrition">Calories</p>
                          </div>
                          <div class="kcal"><p>550 kcal</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block y-color p-2 rounded-3 me-2"><i class="fa-solid fa-wheat-awn"></i></span>
                            <p class="d-inline-block N-nutrition">Carbohydrates</p>
                          </div>
                          <div class="kcal"><p>70g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block g-color p-2 rounded-3 me-2"><i class="fas fa-seedling"></i></span>
                            <p class="d-inline-block N-nutrition">Fiber</p>
                          </div>
                          <div class="kcal"><p>3g</p></div>
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block b-color p-2 rounded-3 me-2"><i class="fas fa-dumbbell"></i></span>
                            <p class="d-inline-block N-nutrition">Protein</p>
                          </div>
                          <div class="kcal"><p>22g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block db-color p-2 rounded-3 me-2"><i class="fa-solid fa-droplet"></i></span>
                            <p class="d-inline-block N-nutrition">Fat</p>
                          </div>
                          <div class="kcal"><p>20g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block p-color p-2 rounded-3 me-2"><i class="fas fa-cube"></i></span>
                            <p class="d-inline-block N-nutrition">Sodium</p>
                          </div>
                          <div class="kcal"><p>600mg</p></div>
                        </div>
                      </div>
                  </div>`,
    Che: `<div class="Chef mt-3 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Use freshly grated Parmesan for best flavor</p>
          </div>
          <div class="Chef mt-4 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Do not scramble the eggs, mix off heat</p>
          </div>`,
    reviews: `  <span class="ms-3 align-self-center"><i class="fas fa-star gold"></i></span>
                <span class="align-self-center ms-3 me-3">4.7</span>
                <span class="align-self-center" style="color: #6a7282">(212 reviews)</span`,
    time: `     <div class="mt-3">
                  <span class="clock"><i class="fas fa-clock"></i></span>
                  <p class="prep">Prep Time</p>
                  <p class="time">10 min</p>
                </div>
                <div class="mt-3">
                  <span class="burner"><i class="fas fa-fire-burner"></i></span>
                  <p class="prep">Cook Time</p>
                  <p class="time">15 min</p>
                </div>
                <div class="mt-3">
                  <span class="users"><i class="fas fa-users"></i></span>
                  <p class="prep">Servings</p>
                  <p class="time">2 people</p>
                </div>`,
    photo: `url(./img/photo-1612874742237-6526221588e3.avif)`,
  },
  {
    title: `    <h1>Beef Tacos</h1>
                <p>Spicy Mexican tacos with beef and fresh toppings</p>`,
    mini: ` <span class="colored level">Easy</span>
            <span class="colored country">Mexican</span>`,
    ing: `  <div>
                    <span class="in-number">1</span>
                    <p class="d-inline-block in-detalis">
                      250g ground beef
                    </p>
                  </div>
                  <div>
                    <span class="in-number">2</span>
                    <p class="d-inline-block in-detalis">
                      6 taco shells
                    </p>
                  </div>
                  <div>
                    <span class="in-number">3</span>
                    <p class="d-inline-block in-detalis">
                      1 tomato, diced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">4</span>
                    <p class="d-inline-block in-detalis">
                      1/2 onion, diced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">5</span>
                    <p class="d-inline-block in-detalis">
                      Lettuce leaves
                    </p>
                  </div>`,
    ins: `<div class="ms-5">
                    <span class="instructions-number d-inline-block rounded-4">1</span>
                    <p class="d-inline-block instructions-detalis">
                      Cook beef with taco seasoning until fully browned.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">2</span>
                    <p class="d-inline-block instructions-detalis">
                      Warm taco shells in oven.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">3</span>
                    <p class="d-inline-block instructions-detalis">
                      Assemble tacos with beef, tomato, onion, and lettuce.
                    </p>
                  </div>`,
    nut: `<div
                    class="row mt-3 d-flex justify-content-between w-nutrition ms-auto me-auto">
                      <div class="col-md-6">
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block r-color p-2 rounded-3 me-2"><i class="fas fa-fire"></i></span>
                            <p class="d-inline-block N-nutrition">Calories</p>
                          </div>
                          <div class="kcal"><p>450 kcal</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block y-color p-2 rounded-3 me-2"><i class="fa-solid fa-wheat-awn"></i></span>
                            <p class="d-inline-block N-nutrition">Carbohydrates</p>
                          </div>
                          <div class="kcal"><p>40g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block g-color p-2 rounded-3 me-2"><i class="fas fa-seedling"></i></span>
                            <p class="d-inline-block N-nutrition">Fiber</p>
                          </div>
                          <div class="kcal"><p>4g</p></div>
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block b-color p-2 rounded-3 me-2"><i class="fas fa-dumbbell"></i></span>
                            <p class="d-inline-block N-nutrition">Protein</p>
                          </div>
                          <div class="kcal"><p>25g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block db-color p-2 rounded-3 me-2"><i class="fa-solid fa-droplet"></i></span>
                            <p class="d-inline-block N-nutrition">Fat</p>
                          </div>
                          <div class="kcal"><p>18g</p></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                          <div>
                            <span class="d-inline-block p-color p-2 rounded-3 me-2"><i class="fas fa-cube"></i></span>
                            <p class="d-inline-block N-nutrition">Sodium</p>
                          </div>
                          <div class="kcal"><p>700mg</p></div>
                        </div>
                      </div>
                  </div>`,
    Che: `<div class="Chef mt-3 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Use fresh toppings for best taste</p>
          </div>
          <div class="Chef mt-4 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Do not overcook the beef</p>
          </div>`,
    reviews: `  <span class="ms-3 align-self-center"><i class="fas fa-star gold"></i></span>
                <span class="align-self-center ms-3 me-3">4.6</span>
                <span class="align-self-center" style="color: #6a7282">(145 reviews)</span`,
    time: `     <div class="mt-3">
                  <span class="clock"><i class="fas fa-clock"></i></span>
                  <p class="prep">Prep Time</p>
                  <p class="time">15 min</p>
                </div>
                <div class="mt-3">
                  <span class="burner"><i class="fas fa-fire-burner"></i></span>
                  <p class="prep">Cook Time</p>
                  <p class="time">10 min</p>
                </div>
                <div class="mt-3">
                  <span class="users"><i class="fas fa-users"></i></span>
                  <p class="prep">Servings</p>
                  <p class="time">3 people</p>
                </div>`,
    photo: `url(./img/photo-1565299585323-38d6b0865b47.avif)`,
  },
  {
    title: `    <h1>Vegetable Curry</h1>
                <p>Spicy and creamy Indian vegetable curry</p>`,
    mini: ` <span class="colored level">Medium</span>
            <span class="colored country">Indian</span>`,
    ing: `  <div>
                    <span class="in-number">1</span>
                    <p class="d-inline-block in-detalis">
                      1 cup cauliflower florets
                    </p>
                  </div>
                  <div>
                    <span class="in-number">2</span>
                    <p class="d-inline-block in-detalis">
                      1 cup diced potatoes
                    </p>
                  </div>
                  <div>
                    <span class="in-number">3</span>
                    <p class="d-inline-block in-detalis">
                      1 cup peas
                    </p>
                  </div>
                  <div>
                    <span class="in-number">4</span>
                    <p class="d-inline-block in-detalis">
                      1 onion, chopped
                    </p>
                  </div>
                  <div>
                    <span class="in-number">5</span>
                    <p class="d-inline-block in-detalis">
                      2 tomatoes, pureed
                    </p>
                  </div>
                  <div>
                    <span class="in-number">6</span>
                    <p class="d-inline-block in-detalis">
                      3 cloves garlic, minced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">7</span>
                    <p class="d-inline-block in-detalis">
                      1 inch ginger, grated
                    </p>
                  </div>
                  <div>
                    <span class="in-number">8</span>
                    <p class="d-inline-block in-detalis">
                      1 tsp turmeric
                    </p>
                  </div>
                  <div>
                    <span class="in-number">9</span>
                    <p class="d-inline-block in-detalis">
                      2 tsp garam masala
                    </p>
                  </div>
                  <div>
                    <span class="in-number">10</span>
                    <p class="d-inline-block in-detalis">
                      1 cup coconut milk
                    </p>
                  </div>`,
    ins: `<div class="ms-5">
                    <span class="instructions-number d-inline-block rounded-4">1</span>
                    <p class="d-inline-block instructions-detalis">
                      Heat oil, sauté onions, garlic, and ginger until golden.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">2</span>
                    <p class="d-inline-block instructions-detalis">
                      Add turmeric and garam masala, cook 1 minute.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">3</span>
                    <p class="d-inline-block instructions-detalis">
                      Add potatoes, cauliflower, peas, and tomato puree. Simmer 10 min.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">4</span>
                    <p class="d-inline-block instructions-detalis">
                      Pour in coconut milk and simmer until vegetables are tender.
                    </p>
                  </div>`,
    nut: `<div class="row mt-3 d-flex justify-content-between w-nutrition ms-auto me-auto">
                    <div class="col-md-6">
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block r-color p-2 rounded-3 me-2"><i class="fas fa-fire"></i></span>
                          <p class="d-inline-block N-nutrition">Calories</p>
                        </div>
                        <div class="kcal"><p>280 kcal</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block y-color p-2 rounded-3 me-2"><i class="fa-solid fa-wheat-awn"></i></span>
                          <p class="d-inline-block N-nutrition">Carbohydrates</p>
                        </div>
                        <div class="kcal"><p>35g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block g-color p-2 rounded-3 me-2"><i class="fas fa-seedling"></i></span>
                          <p class="d-inline-block N-nutrition">Fiber</p>
                        </div>
                        <div class="kcal"><p>8g</p></div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block b-color p-2 rounded-3 me-2"><i class="fas fa-dumbbell"></i></span>
                          <p class="d-inline-block N-nutrition">Protein</p>
                        </div>
                        <div class="kcal"><p>7g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block db-color p-2 rounded-3 me-2"><i class="fa-solid fa-droplet"></i></span>
                          <p class="d-inline-block N-nutrition">Fat</p>
                        </div>
                        <div class="kcal"><p>15g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block p-color p-2 rounded-3 me-2"><i class="fas fa-cube"></i></span>
                          <p class="d-inline-block N-nutrition">Sodium</p>
                        </div>
                        <div class="kcal"><p>450mg</p></div>
                      </div>
                    </div>
                  </div>`,
    Che: `<div class="Chef mt-3 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Cook vegetables until tender but not mushy</p>
          </div>
          <div class="Chef mt-4 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Add coconut milk last to prevent curdling</p>
          </div>`,
    reviews: `  <span class="ms-3 align-self-center"><i class="fas fa-star gold"></i></span>
                <span class="align-self-center ms-3 me-3">4.8</span>
                <span class="align-self-center" style="color: #6a7282">(198 reviews)</span`,
    time: `     <div class="mt-3">
                  <span class="clock"><i class="fas fa-clock"></i></span>
                  <p class="prep">Prep Time</p>
                  <p class="time">20 min</p>
                </div>
                <div class="mt-3">
                  <span class="burner"><i class="fas fa-fire-burner"></i></span>
                  <p class="prep">Cook Time</p>
                  <p class="time">25 min</p>
                </div>
                <div class="mt-3">
                  <span class="users"><i class="fas fa-users"></i></span>
                  <p class="prep">Servings</p>
                  <p class="time">4 people</p>
                </div>`,
    photo: `url(./img/photo-1601050690597-df0568f70950.avif)`,
  },
  {
    title: `    <h1>Grilled Salmon</h1>
                <p>Simple and healthy salmon fillets with lemon and herbs</p>`,
    mini: ` <span class="colored level">Easy</span>
            <span class="colored country">American</span>`,
    ing: `  <div>
                    <span class="in-number">1</span>
                    <p class="d-inline-block in-detalis">
                      4 salmon fillets
                    </p>
                  </div>
                  <div>
                    <span class="in-number">2</span>
                    <p class="d-inline-block in-detalis">
                      2 lemons, sliced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">3</span>
                    <p class="d-inline-block in-detalis">
                      3 tbsp olive oil
                    </p>
                  </div>
                  <div>
                    <span class="in-number">4</span>
                    <p class="d-inline-block in-detalis">
                      2 cloves garlic, minced
                    </p>
                  </div>
                  <div>
                    <span class="in-number">5</span>
                    <p class="d-inline-block in-detalis">
                      Fresh dill, chopped
                    </p>
                  </div>`,
    ins: `<div class="ms-5">
                    <span class="instructions-number d-inline-block rounded-4">1</span>
                    <p class="d-inline-block instructions-detalis">
                      Preheat grill to medium-high heat.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">2</span>
                    <p class="d-inline-block instructions-detalis">
                      Brush salmon with olive oil, garlic, and dill.
                    </p>
                  </div>
                  <div class="ms-5 mt-4">
                    <span class="instructions-number d-inline-block rounded-4">3</span>
                    <p class="d-inline-block instructions-detalis">
                      Grill salmon 4-5 minutes per side, add lemon slices on top.
                    </p>
                  </div>`,
    nut: `<div class="row mt-3 d-flex justify-content-between w-nutrition ms-auto me-auto">
                    <div class="col-md-6">
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block r-color p-2 rounded-3 me-2"><i class="fas fa-fire"></i></span>
                          <p class="d-inline-block N-nutrition">Calories</p>
                        </div>
                        <div class="kcal"><p>360 kcal</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block y-color p-2 rounded-3 me-2"><i class="fa-solid fa-wheat-awn"></i></span>
                          <p class="d-inline-block N-nutrition">Carbohydrates</p>
                        </div>
                        <div class="kcal"><p>3g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block g-color p-2 rounded-3 me-2"><i class="fas fa-seedling"></i></span>
                          <p class="d-inline-block N-nutrition">Fiber</p>
                        </div>
                        <div class="kcal"><p>1g</p></div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block b-color p-2 rounded-3 me-2"><i class="fas fa-dumbbell"></i></span>
                          <p class="d-inline-block N-nutrition">Protein</p>
                        </div>
                        <div class="kcal"><p>34g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block db-color p-2 rounded-3 me-2"><i class="fa-solid fa-droplet"></i></span>
                          <p class="d-inline-block N-nutrition">Fat</p>
                        </div>
                        <div class="kcal"><p>22g</p></div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center mb-3 rounded-3 s-color p-3">
                        <div>
                          <span class="d-inline-block p-color p-2 rounded-3 me-2"><i class="fas fa-cube"></i></span>
                          <p class="d-inline-block N-nutrition">Sodium</p>
                        </div>
                        <div class="kcal"><p>480mg</p></div>
                      </div>
                    </div>
                  </div>`,
    Che: `<div class="Chef mt-3 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Do not overcook salmon to keep it moist</p>
          </div>
          <div class="Chef mt-4 p-3 rounded-4">
            <span class="d-inline-block rounded-circle"><i class="fas fa-check"></i></span>
            <p class="d-inline-block">Serve immediately with lemon wedges</p>
          </div>`,
    reviews: `  <span class="ms-3 align-self-center"><i class="fas fa-star gold"></i></span>
                <span class="align-self-center ms-3 me-3">4.9</span>
                <span class="align-self-center" style="color: #6a7282">(210 reviews)</span`,
    time: `     <div class="mt-3">
                  <span class="clock"><i class="fas fa-clock"></i></span>
                  <p class="prep">Prep Time</p>
                  <p class="time">10 min</p>
                </div>
                <div class="mt-3">
                  <span class="burner"><i class="fas fa-fire-burner"></i></span>
                  <p class="prep">Cook Time</p>
                  <p class="time">12 min</p>
                </div>
                <div class="mt-3">
                  <span class="users"><i class="fas fa-users"></i></span>
                  <p class="prep">Servings</p>
                  <p class="time">4 people</p>
                </div>`,
    photo: `url(./img/photo-1455619452474-d2be8b1e70cd.avif)`,
  },
];


var btn = document.querySelector(".J-btn");
let index = 0;

def.main.innerHTML = recipes[index].title;
def.mini.innerHTML = recipes[index].mini;
def.reviews.innerHTML = recipes[index].reviews;
def.time.innerHTML = recipes[index].time;
def.ingredients.innerHTML = recipes[index].ing;
def.instructions.innerHTML = recipes[index].ins;
def.nutrition.innerHTML = recipes[index].nut;
def.Chef.innerHTML = recipes[index].Che;
def.photo.style.backgroundImage = recipes[index].photo;

btn.onclick = function () {
  const RandomIndex = Math.floor(Math.random() * recipes.length);
  def.main.innerHTML = recipes[RandomIndex].title;
  def.mini.innerHTML = recipes[RandomIndex].mini;
  def.reviews.innerHTML = recipes[RandomIndex].reviews;
  def.time.innerHTML = recipes[RandomIndex].time;
  def.ingredients.innerHTML = recipes[RandomIndex].ing;
  def.instructions.innerHTML = recipes[RandomIndex].ins;
  def.nutrition.innerHTML = recipes[RandomIndex].nut;
  def.Chef.innerHTML = recipes[RandomIndex].Che;
  def.photo.style.backgroundImage = recipes[RandomIndex].photo;
};

console.log(def.photo);
