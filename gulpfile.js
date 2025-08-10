const {src,dest, watch,parallel,series} = require ('gulp');

const scss        = require('gulp-sass')(require('sass'));
const concat      = require('gulp-concat');
const uglify      = require('gulp-uglify-es').default;
const browserSync = require('browser-sync').create();
const autoprefixer = require('gulp-autoprefixer');
const clean = require('gulp-clean');
const avif = require('gulp-avif');
const webp = require('gulp-webp');
const imagemin = require('gulp-imagemin');
const newer = require('gulp-newer');
const svgSprite = require('gulp-svg-sprite');
const fonter = require('gulp-fonter');
const ttf2woff = require('gulp-ttf2woff');
const include = require('gulp-include');


function pages(){
    return src('app/pages/*.html')
    .pipe(include({
      includePath :'app/components' 
    }))
    .pipe(dest('app'))
    .pipe(browserSync.stream());
}

function fonts(){
    return src('app/fonts/src/*.*')
    .pipe(fonter({
        formats: ['woff', 'ttf']
    }))

    .pipe(src('app/fonts/*ttf'))
    .pipe(ttf2woff())


    .pipe(dest('app/fonts/dest'))
}

function images (){
     return src('app/images/src/*.*')

     .pipe(avif({quality:50}))    
     .pipe(newer('app/images/dist'))
   
     .pipe(src('app/images/src/*.*')) 
     .pipe(newer('app/images/dist'))
     .pipe(webp())

     .pipe(src('app/images/src/*.*'))   
     .pipe(newer('app/images/dist'))
     .pipe(imagemin())

     .pipe(dest('app/images/dist'))
      
}

function sprite(){
return src('app/images/dist/*.svg')
.pipe(svgSprite({
mode:{
    stack:{ 
 
    sprite: '../sprite.svg',
     example:true
    }               
}
}))
.pipe(dest('app/images/dist'))
}

function scripts(){
    return src([
        'node_modules/swiper/swiper-bundle.js',
        'app/js/main.js',
        '!app/js/*.min.js',  
        'node_modules/swiper/swiper-bundle.js'                                         //исключение

    ])
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe (dest('app/js'))
    .pipe(browserSync.stream());
}

 

function styles(){
    return src(['app/scss/*.+(scss|css)','node_modules/swiper/swiper-bundle.min.css'])
    .pipe(autoprefixer({overrideBrowserslist:['last 10 version']}))
    .pipe(concat('style.min.css'))
    .pipe(scss({outputStyle: 'compressed'}))
    .pipe(dest('app/css'))
    .pipe(browserSync.stream());
}


function watching(){
    browserSync.init({
        server: {
            baseDir: "app/"
        }
    });
    watch(['app/scss/style.scss'], styles)
    watch(['app/images/src'], images)
    watch(['app/js/main.js'], scripts)
    watch(['app/components/*.*','app/pages/*'], pages)

    watch(['app/*.html']).on('change', browserSync.reload)
}   

function cleandist(){
    return src('dist')
    .pipe(clean())
}

function bilding (){
    return src([
        'app/css/style.min.css',
        'app/images/dist/*.*',
        '!app/images/dist/*.svg',
        'app/fonts/**/*.*',
        'app/js/main.min.js',
        'app/*.html',
        'app/components/*.html'
    ],{base : 'app'})
    .pipe(dest('dist'))
}



exports.fonts = fonts;
exports.pages = pages;

exports.bilding = bilding;

exports.styles = styles;
exports.sprite = sprite;
exports.images = images;
exports.scripts = scripts;
exports.watching = watching;
exports.bild =  series(cleandist, bilding); 

exports.default = parallel(styles,pages,images,scripts,watching);