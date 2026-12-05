const app = Vue.createApp({
    data() {
        return {
            message: "CSS AND JAVASCRIPT IN THEIR OWN FOLDER",

            manyFoods: [
                { name: 'Burrito', url: 'img/img_burrito.svg' },
                { name: 'Salad', url: 'img/img_salad.svg' },
                { name: 'Cake', url: 'img/img_cake.svg' },
                { name: 'Soup', url: 'img/img_soup.svg' },
                { name: 'Fish', url: 'img/img_fish.svg' },
                { name: 'Pizza', url: 'img/img_pizza.svg' },
                { name: 'Rice', url: 'img/img_rice.svg' }
            ]
        }
    }
});

app.mount('#app');
