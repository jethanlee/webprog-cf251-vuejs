const app = Vue.createApp({
    data() {
        return {
            message: "CSS AND JAVASCRIPT IN THEIR OWN FOLDER",

            manyFoods: [
                { name: 'Burrito', url: 'img_burrito.svg' },
                { name: 'Salad', url: 'img_salad.svg' },
                { name: 'Cake', url: 'img_cake.svg' },
                { name: 'Soup', url: 'img_soup.svg' },
                { name: 'Fish', url: 'img_fish.svg' },
                { name: 'Pizza', url: 'img_pizza.svg' },
                { name: 'Rice', url: 'img_rice.svg' }
            ]
        }
    }
});

app.mount('#app');
