'use strict';

const personalMovieDB = {
    count: 0,
    movies: {},
    actors: {},
    genres: [],
    privat: true,

    start: function() {
       
    while (personalMovieDB.count == '' || personalMovieDB.count == null || isNaN(personalMovieDB.count)) 
            personalMovieDB.count = +prompt('Скільки фільмів ви переглянули?', '');
    },

    rememberMyFilms: function() {
        for (let i=0; i < 2; i++) {
    const a = prompt('Один з останніх переглянутих фільмів?',  ''),
          b = prompt('Як його оцінете?', '');
          if (a != null && b != null && a != '' && b!= '' && a.length < 50) {
            personalMovieDB.movies[a] = b; 
            console.log('done');

            } else {
                console.log('error');
                i--;
            }
        }
    },

    detectPersonalLevel: function()  {
                if (personalMovieDB.count < 10) {
                console.log('Переглянутозамало фільмів');
            } else if (personalMovieDB.count >= 10 && personalMovieDB.count < 30) {
                console.log('Ви класичний глядач');
            } else if (personalMovieDB.count >= 30) {
                console.log('Ви кіноман');
            } else {
                console.log('Сталася помилка');
            }
            },  

    showMyDB: function(hidden) {
        if (!hidden) {
        console.log(personalMovieDB);
    } 
    },

    writeYourGenres: function() {
        for (let i = 1; i <= 3; i++) {
        personalMovieDB.genres[i - 1] = prompt(`Ваш улюблений жанр під номером ${i}`);
           
          if  (personalMovieDB.genres[i - 1]==''|| personalMovieDB.genres[i - 1]==null ) {
            i--;
            
          }
        }  

        personalMovieDB.genres.forEach((item, i ) => {
            console.log(`Улюблений жанр ${i+1} - це ${item}`);
        })           
    },      
        
    toggleVisibleMyDB: function () {
        if (personalMovieDB.privat) {
            personalMovieDB.privat=false;
        } else {
            personalMovieDB.privat=true;
        }
    }
}

personalMovieDB.start();
personalMovieDB.rememberMyFilms();
personalMovieDB.detectPersonalLevel();
personalMovieDB.showMyDB();
personalMovieDB.writeYourGenres();


    








