let aaA = document.getElementById('aaA');
let aaB = document.getElementById('aaB');
let aA = [
    document.getElementById('Da'),
    document.getElementById('Db'),
    document.getElementById('Dc'),
    document.getElementById('Dd'),
    document.getElementById('De'),
    document.getElementById('Df'),
    document.getElementById('Dg'),
    document.getElementById('Dh'),
    document.getElementById('Di'),
    document.getElementById('Dj')
];

let bA = [
    document.getElementById('Aa'),
    document.getElementById('Ab'),
    document.getElementById('Ac'),
    document.getElementById('Ad'),
    document.getElementById('Ae'),
    document.getElementById('Af'),
    document.getElementById('Ag'),
    document.getElementById('Ah'),
    document.getElementById('Ai'),
    document.getElementById('Aj')
];

let cA = [
    document.getElementById('Ba'),
    document.getElementById('Bb'),
    document.getElementById('Bc'),
    document.getElementById('Bd'),
    document.getElementById('Be'),
    document.getElementById('Bf'),
    document.getElementById('Bg'),
    document.getElementById('Bh'),
    document.getElementById('Bi'),
    document.getElementById('Bj')
];

let dA = [
    document.getElementById('Ca'),
    document.getElementById('Cb'),
    document.getElementById('Cc'),
    document.getElementById('Cd'),
    document.getElementById('Ce'),
    document.getElementById('Cf'),
    document.getElementById('Cg'),
    document.getElementById('Ch'),
    document.getElementById('Ci'),
    document.getElementById('Cj')
];

let dE = [
    document.getElementById('DaE'),
    document.getElementById('DbE'),
    document.getElementById('DcE'),
    document.getElementById('DdE'),
    document.getElementById('DeE'),
    document.getElementById('DfE'),
    document.getElementById('DgE'),
    document.getElementById('DhE'),
    document.getElementById('DiE'),
    document.getElementById('DjE')
];

let aE = [
    document.getElementById('AaE'),
    document.getElementById('AbE'),
    document.getElementById('AcE'),
    document.getElementById('AdE'),
    document.getElementById('AeE'),
    document.getElementById('AfE'),
    document.getElementById('AgE'),
    document.getElementById('AhE'),
    document.getElementById('AiE'),
    document.getElementById('AjE')
];

let bE = [
    document.getElementById('BaE'),
    document.getElementById('BbE'),
    document.getElementById('BcE'),
    document.getElementById('BdE'),
    document.getElementById('BeE'),
    document.getElementById('BfE'),
    document.getElementById('BgE'),
    document.getElementById('BhE'),
    document.getElementById('BiE'),
    document.getElementById('BjE')
];

let cE = [
    document.getElementById('CaE'),
    document.getElementById('CbE'),
    document.getElementById('CcE'),
    document.getElementById('CdE'),
    document.getElementById('CeE'),
    document.getElementById('CfE'),
    document.getElementById('CgE'),
    document.getElementById('ChE'),
    document.getElementById('CiE'),
    document.getElementById('CjE')
];

let e = [
    document.getElementById('Ea'),
    document.getElementById('Eb'),
    document.getElementById('Ec'),
    document.getElementById('Ed'),
    document.getElementById('Ee'),
    document.getElementById('Ef'),
    document.getElementById('Eg'),
    document.getElementById('Eh'),
    document.getElementById('Ei'),
    document.getElementById('Ej')
];

let f = [
    document.getElementById('Fa'),
    document.getElementById('Fb'),
    document.getElementById('Fc'),
    document.getElementById('Fd'),
    document.getElementById('Fe'),
    document.getElementById('Ff'),
    document.getElementById('Fg'),
    document.getElementById('Fh'),
    document.getElementById('Fi'),
    document.getElementById('Fj')
];

let g = [
    document.getElementById('Ga'),
    document.getElementById('Gb'),
    document.getElementById('Gc'),
    document.getElementById('Gd'),
    document.getElementById('Ge'),
    document.getElementById('Gf'),
    document.getElementById('Gg'),
    document.getElementById('Gh'),
    document.getElementById('Gi'),
    document.getElementById('Gj')
];

let h = [
    document.getElementById('Ha'),
    document.getElementById('Hb'),
    document.getElementById('Hc'),
    document.getElementById('Hd'),
    document.getElementById('He'),
    document.getElementById('Hf'),
    document.getElementById('Hg'),
    document.getElementById('Hh'),
    document.getElementById('Hi'),
    document.getElementById('Hj')
];

let i = [
    document.getElementById('Ia'),
    document.getElementById('Ib'),
    document.getElementById('Ic'),
    document.getElementById('Id'),
    document.getElementById('Ie'),
    document.getElementById('If'),
    document.getElementById('Ig'),
    document.getElementById('Ih'),
    document.getElementById('Ii'),
    document.getElementById('Ij')
];

let j = [
    document.getElementById('Ja'),
    document.getElementById('Jb'),
    document.getElementById('Jc'),
    document.getElementById('Jd'),
    document.getElementById('Je'),
    document.getElementById('Jf'),
    document.getElementById('Jg'),
    document.getElementById('Jh'),
    document.getElementById('Ji'),
    document.getElementById('Jj')
];

let k = [
    document.getElementById('Ka'),
    document.getElementById('Kb'),
    document.getElementById('Kc'),
    document.getElementById('Kd'),
    document.getElementById('Ke'),
    document.getElementById('Kf'),
    document.getElementById('Kg'),
    document.getElementById('Kh'),
    document.getElementById('Ki'),
    document.getElementById('Kj')
];

let m = [
    document.getElementById('Ma'),
    document.getElementById('Mb'),
    document.getElementById('Mc'),
    document.getElementById('Md'),
    document.getElementById('Me'),
    document.getElementById('Mf'),
    document.getElementById('Mg'),
    document.getElementById('Mh'),
    document.getElementById('Mi'),
    document.getElementById('Mj')
];

let run = document.getElementById('run');
let clear = document.getElementById('clear');
let sand = document.getElementById('sand');
let gravel = document.getElementById('gravel');
let fBtn = document.getElementById('fBtn');
let sBtn = document.getElementById('sBtn');
let tBtn = document.getElementById('tBtn');
let foBtn = document.getElementById('foBtn');
let fiBtn = document.getElementById('fiBtn');

let columns = 10;

let er = document.getElementById('error');
let r = true;
const settings = document.getElementById('stngs');
const gear = document.getElementById('gear');

let blipSound = new Audio('blip-sound.mp3');
let blipSoundReverse = new Audio('blip-sound-reverse.mp3');

function stngsToggle() {
  settings.classList.toggle('open');
  if (settings.classList.contains('open')) {
    gear.style.transform = 'rotate(180deg)';
    blipSound.play();
    blipSound.currentTime = 0;
  } else {
    gear.style.transform = 'rotate(0deg)';
    blipSoundReverse.play();
    blipSoundReverse.currentTime = 0;
  }
}

gear.addEventListener('click', stngsToggle);

gear.addEventListener('click', stngsToggle);

function tenColumns(){
    columns = 10;
    fOne();
}

function nineColumns(){
    columns = 9;
    fTwo();
}

function eightColumns(){
    columns = 8;
    fThree();
}

function sevenColumns(){
    columns = 7;
    fFour();
}

function sixColumns(){
    columns = 6;
    fFive();
}

fBtn.addEventListener('click', tenColumns);
sBtn.addEventListener('click', nineColumns);
tBtn.addEventListener('click', eightColumns);
foBtn.addEventListener('click', sevenColumns);
fiBtn.addEventListener('click', sixColumns);

const all = [aE, bE, cE, dE, e, f, g, h, i, j, k, m];
const otherHalf = [e, f, g, h, i, j, k, m];

let makeAllNum = Number(otherHalf.innerHTML);

function fOne(){
if(columns == 10){
    all.forEach(array =>{
        array.forEach(el =>{
            el.style.display = 'table-cell';
        })
    })
  }
} 

function fTwo(){
  if(columns == 9){
      all.forEach(array =>{
          array.forEach(el =>{
            el.style.display = 'table-cell';
          })
      })

      aE[0].style.display = 'none';
        bE[0].style.display = 'none';
        cE[0].style.display = 'none';
        dE[0].style.display = 'none';
        e[0].style.display = 'none';
        f[0].style.display = 'none';
        g[0].style.display = 'none';
        h[0].style.display = 'none';
        i[0].style.display = 'none';
        j[0].style.display = 'none';
        k[0].style.display = 'none';
        m[0].style.display = 'none';

        aA[0].value = '';
        bA[0].value = '';
        cA[0].value = '';
        dA[0].value = '';
        e[0].innerHTML = '';
        f[0].innerHTML = '';
        g[0].innerHTML = '';
        h[0].innerHTML = '';
        i[0].innerHTML = '';
        j[0].innerHTML = '';
        k[0].innerHTML = '';
        m[0].innerHTML = '';

  }
}

function fThree(){
    if(columns == 8){
        all.forEach(array =>{
            array.forEach(el =>{
              el.style.display = 'table-cell';
            })
        })
  
        aE[0].style.display = 'none';
        bE[0].style.display = 'none';
        cE[0].style.display = 'none';
        dE[0].style.display = 'none';
        e[0].style.display = 'none';
        f[0].style.display = 'none';
        g[0].style.display = 'none';
        h[0].style.display = 'none';
        i[0].style.display = 'none';
        j[0].style.display = 'none';
        k[0].style.display = 'none';
        m[0].style.display = 'none';

        aE[1].style.display = 'none';
        bE[1].style.display = 'none';
        cE[1].style.display = 'none';
        dE[1].style.display = 'none';
        e[1].style.display = 'none';
        f[1].style.display = 'none';
        g[1].style.display = 'none';
        h[1].style.display = 'none';
        i[1].style.display = 'none';
        j[1].style.display = 'none';
        k[1].style.display = 'none';
        m[1].style.display = 'none';

        aA[0].value = '';
        bA[0].value = '';
        cA[0].value = '';
        dA[0].value = '';
        e[0].innerHTML = '';
        f[0].innerHTML = '';
        g[0].innerHTML = '';
        h[0].innerHTML = '';
        i[0].innerHTML = '';
        j[0].innerHTML = '';
        k[0].innerHTML = '';
        m[0].innerHTML = '';

        aA[1].value = '';
        bA[1].value = '';
        cA[1].value = '';
        dA[1].value = '';
        e[1].innerHTML = '';
        f[1].innerHTML = '';
        g[1].innerHTML = '';
        h[1].innerHTML = '';
        i[1].innerHTML = '';
        j[1].innerHTML = '';
        k[1].innerHTML = '';
        m[1].innerHTML = '';

    }
  }

  function fFour(){
    if(columns == 7){
        all.forEach(array =>{
            array.forEach(el =>{
              el.style.display = 'table-cell';
            })
        })
  
        aE[0].style.display = 'none';
        bE[0].style.display = 'none';
        cE[0].style.display = 'none';
        dE[0].style.display = 'none';
        e[0].style.display = 'none';
        f[0].style.display = 'none';
        g[0].style.display = 'none';
        h[0].style.display = 'none';
        i[0].style.display = 'none';
        j[0].style.display = 'none';
        k[0].style.display = 'none';
        m[0].style.display = 'none';

        aE[1].style.display = 'none';
        bE[1].style.display = 'none';
        cE[1].style.display = 'none';
        dE[1].style.display = 'none';
        e[1].style.display = 'none';
        f[1].style.display = 'none';
        g[1].style.display = 'none';
        h[1].style.display = 'none';
        i[1].style.display = 'none';
        j[1].style.display = 'none';
        k[1].style.display = 'none';
        m[1].style.display = 'none';

        aE[2].style.display = 'none';
        bE[2].style.display = 'none';
        cE[2].style.display = 'none';
        dE[2].style.display = 'none';
        e[2].style.display = 'none';
        f[2].style.display = 'none';
        g[2].style.display = 'none';
        h[2].style.display = 'none';
        i[2].style.display = 'none';
        j[2].style.display = 'none';
        k[2].style.display = 'none';
        m[2].style.display = 'none';

        aA[0].value = '';
        bA[0].value = '';
        cA[0].value = '';
        dA[0].value = '';
        e[0].innerHTML = '';
        f[0].innerHTML = '';
        g[0].innerHTML = '';
        h[0].innerHTML = '';
        i[0].innerHTML = '';
        j[0].innerHTML = '';
        k[0].innerHTML = '';
        m[0].innerHTML = '';

        aA[1].value = '';
        bA[1].value = '';
        cA[1].value = '';
        dA[1].value = '';
        e[1].innerHTML = '';
        f[1].innerHTML = '';
        g[1].innerHTML = '';
        h[1].innerHTML = '';
        i[1].innerHTML = '';
        j[1].innerHTML = '';
        k[1].innerHTML = '';
        m[1].innerHTML = '';

        aA[2].value = '';
        bA[2].value = '';
        cA[2].value = '';
        dA[2].value = '';
        e[2].innerHTML = '';
        f[2].innerHTML = '';
        g[2].innerHTML = '';
        h[2].innerHTML = '';
        i[2].innerHTML = '';
        j[2].innerHTML = '';
        k[2].innerHTML = '';
        m[2].innerHTML = '';
    }
  }

  function fFive(){
    if(columns == 6){
        all.forEach(array =>{
            array.forEach(el =>{
              el.style.display = 'table-cell';
            })
        })
  
        aE[0].style.display = 'none';
        bE[0].style.display = 'none';
        cE[0].style.display = 'none';
        dE[0].style.display = 'none';
        e[0].style.display = 'none';
        f[0].style.display = 'none';
        g[0].style.display = 'none';
        h[0].style.display = 'none';
        i[0].style.display = 'none';
        j[0].style.display = 'none';
        k[0].style.display = 'none';
        m[0].style.display = 'none';

        aE[1].style.display = 'none';
        bE[1].style.display = 'none';
        cE[1].style.display = 'none';
        dE[1].style.display = 'none';
        e[1].style.display = 'none';
        f[1].style.display = 'none';
        g[1].style.display = 'none';
        h[1].style.display = 'none';
        i[1].style.display = 'none';
        j[1].style.display = 'none';
        k[1].style.display = 'none';
        m[1].style.display = 'none';

        aE[2].style.display = 'none';
        bE[2].style.display = 'none';
        cE[2].style.display = 'none';
        dE[2].style.display = 'none';
        e[2].style.display = 'none';
        f[2].style.display = 'none';
        g[2].style.display = 'none';
        h[2].style.display = 'none';
        i[2].style.display = 'none';
        j[2].style.display = 'none';
        k[2].style.display = 'none';
        m[2].style.display = 'none';

        aE[3].style.display = 'none';
        bE[3].style.display = 'none';
        cE[3].style.display = 'none';
        dE[3].style.display = 'none';
        e[3].style.display = 'none';
        f[3].style.display = 'none';
        g[3].style.display = 'none';
        h[3].style.display = 'none';
        i[3].style.display = 'none';
        j[3].style.display = 'none';
        k[3].style.display = 'none';
        m[3].style.display = 'none';

        aA[0].value = '';
        bA[0].value = '';
        cA[0].value = '';
        dA[0].value = '';
        e[0].innerHTML = '';
        f[0].innerHTML = '';
        g[0].innerHTML = '';
        h[0].innerHTML = '';
        i[0].innerHTML = '';
        j[0].innerHTML = '';
        k[0].innerHTML = '';
        m[0].innerHTML = '';

        aA[1].value = '';
        bA[1].value = '';
        cA[1].value = '';
        dA[1].value = '';
        e[1].innerHTML = '';
        f[1].innerHTML = '';
        g[1].innerHTML = '';
        h[1].innerHTML = '';
        i[1].innerHTML = '';
        j[1].innerHTML = '';
        k[1].innerHTML = '';
        m[1].innerHTML = '';

        aA[2].value = '';
        bA[2].value = '';
        cA[2].value = '';
        dA[2].value = '';
        e[2].innerHTML = '';
        f[2].innerHTML = '';
        g[2].innerHTML = '';
        h[2].innerHTML = '';
        i[2].innerHTML = '';
        j[2].innerHTML = '';
        k[2].innerHTML = '';
        m[2].innerHTML = '';

        aA[3].value = '';
        bA[3].value = '';
        cA[3].value = '';
        dA[3].value = '';
        e[3].innerHTML = '';
        f[3].innerHTML = '';
        g[3].innerHTML = '';
        h[3].innerHTML = '';
        i[3].innerHTML = '';
        j[3].innerHTML = '';
        k[3].innerHTML = '';
        m[3].innerHTML = '';
    }
  }

const half = [aA, bA, cA, dA];

function deleteAll(){
    half.forEach(array =>{
        array.forEach(el =>{
            el.value = '';
        })
    })

    otherHalf.forEach(array =>{
        array.forEach(el =>{
            el.innerHTML = '';
        })
    })
    gravel.value = '';
    sand.value = '';
}

clear.addEventListener('click', deleteAll);


function theMath() {
    let activeNine = half.map(array => array.slice(1));
    let activeEight = half.map(array => array.slice(2));
    let activeSeven = half.map(array => array.slice(3));
    let activeSix = half.map(array => array.slice(4));

    let tenFilled = half.every(arr => arr.every(el => el.value.trim() !== ''));
    let nineFilled = activeNine.every(arr => arr.every(el => el.value.trim() !== ''));
    let eightFilled = activeEight.every(arr => arr.every(el => el.value.trim() !== ''));
    let sevenFilled = activeSeven.every(arr => arr.every(el => el.value.trim() !== ''));
    let sixFilled = activeSix.every(arr => arr.every(el => el.value.trim() !== ''));

    let basics = gravel.value.trim() !== '' && sand.value.trim() !== '';

    if (columns === 10 && basics && tenFilled) {
        er.style.opacity = 0;
        aaA.innerHTML =  '%رمل' + sand.value;
        aaB.innerHTML = '%زلط' + gravel.value;
        e[0].innerHTML = aA[0].value;
        e[1].innerHTML = aA[1].value;
        e[2].innerHTML = aA[2].value;
        e[3].innerHTML = aA[3].value;
        e[4].innerHTML = aA[4].value;
        e[5].innerHTML = aA[5].value;
        e[6].innerHTML = aA[6].value;
        e[7].innerHTML = aA[7].value;
        e[8].innerHTML = aA[8].value;
        e[9].innerHTML = aA[9].value;

        f[0].innerHTML = bA[0].value;
        f[1].innerHTML = bA[1].value;
        f[2].innerHTML = bA[2].value;
        f[3].innerHTML = bA[3].value;
        f[4].innerHTML = bA[4].value;
        f[5].innerHTML = bA[5].value;
        f[6].innerHTML = bA[6].value;
        f[7].innerHTML = bA[7].value;
        f[8].innerHTML = bA[8].value;
        f[9].innerHTML = bA[9].value;

        g[0].innerHTML = cA[0].value;
        g[1].innerHTML = cA[1].value;
        g[2].innerHTML = cA[2].value;
        g[3].innerHTML = cA[3].value;
        g[4].innerHTML = cA[4].value;
        g[5].innerHTML = cA[5].value;
        g[6].innerHTML = cA[6].value;
        g[7].innerHTML = cA[7].value;
        g[8].innerHTML = cA[8].value;
        g[9].innerHTML = cA[9].value;

        h[0].innerHTML = bA[0].value * sand.value / 100;
        h[1].innerHTML = bA[1].value * sand.value / 100;
        h[2].innerHTML = bA[2].value * sand.value / 100;
        h[3].innerHTML = bA[3].value * sand.value / 100;
        h[4].innerHTML = bA[4].value * sand.value / 100;
        h[5].innerHTML = bA[5].value * sand.value / 100;
        h[6].innerHTML = bA[6].value * sand.value / 100;
        h[7].innerHTML = bA[7].value * sand.value / 100;
        h[8].innerHTML = bA[8].value * sand.value / 100;
        h[9].innerHTML = bA[9].value * sand.value / 100;
        
        i[0].innerHTML = cA[0].value * gravel.value / 100;
        i[1].innerHTML = cA[1].value * gravel.value / 100;
        i[2].innerHTML = cA[2].value * gravel.value / 100;
        i[3].innerHTML = cA[3].value * gravel.value / 100;
        i[4].innerHTML = cA[4].value * gravel.value / 100;
        i[5].innerHTML = cA[5].value * gravel.value / 100;
        i[6].innerHTML = cA[6].value * gravel.value / 100;
        i[7].innerHTML = cA[7].value * gravel.value / 100;
        i[8].innerHTML = cA[8].value * gravel.value / 100;
        i[9].innerHTML = cA[9].value * gravel.value / 100;

        setTimeout(() =>{
            j[0].innerHTML = Number(h[0].innerHTML) + Number(i[0].innerHTML);
            j[1].innerHTML = Number(h[1].innerHTML) + Number(i[1].innerHTML);
            j[2].innerHTML = Number(h[2].innerHTML) + Number(i[2].innerHTML);
            j[3].innerHTML = Number(h[3].innerHTML) + Number(i[3].innerHTML);
            j[4].innerHTML = Number(h[4].innerHTML) + Number(i[4].innerHTML);
            j[5].innerHTML = Number(h[5].innerHTML) + Number(i[5].innerHTML);
            j[6].innerHTML = Number(h[6].innerHTML) + Number(i[6].innerHTML);
            j[7].innerHTML = Number(h[7].innerHTML) + Number(i[7].innerHTML);
            j[8].innerHTML = Number(h[8].innerHTML) + Number(i[8].innerHTML);
            j[9].innerHTML = Number(h[9].innerHTML) + Number(i[9].innerHTML);
            setTimeout(() =>{
                k[9].innerHTML = Number(j[9].innerHTML) - Number(j[8].innerHTML);
                k[8].innerHTML = Number(j[8].innerHTML) - Number(j[7].innerHTML);
                k[7].innerHTML = Number(j[7].innerHTML) - Number(j[6].innerHTML);
                k[6].innerHTML = Number(j[6].innerHTML) - Number(j[5].innerHTML);
                k[5].innerHTML = Number(j[5].innerHTML) - Number(j[4].innerHTML);
                k[4].innerHTML = Number(j[4].innerHTML) - Number(j[3].innerHTML);
                k[3].innerHTML = Number(j[3].innerHTML) - Number(j[2].innerHTML);
                k[2].innerHTML = Number(j[2].innerHTML) - Number(j[1].innerHTML);
                k[1].innerHTML = Number(j[1].innerHTML) - Number(j[0].innerHTML);
                k[0].innerHTML = Number(j[0].innerHTML)
                setTimeout(() =>{
                    for (let n = 0; n < 10; n++) {
                        let result = Number(k[n].innerHTML) * dA[n].value;
                        m[n].innerHTML = result.toFixed(3);
                    }
                }, 10)
            }, 10)
        }, 10)
    } 
    else if (columns === 9 && basics && nineFilled) {
        er.style.opacity = 0;
        aaA.innerHTML =  '%رمل' + sand.value;
        aaB.innerHTML = '%زلط' + gravel.value;
        e[1].innerHTML = aA[1].value;
        e[2].innerHTML = aA[2].value;
        e[3].innerHTML = aA[3].value;
        e[4].innerHTML = aA[4].value;
        e[5].innerHTML = aA[5].value;
        e[6].innerHTML = aA[6].value;
        e[7].innerHTML = aA[7].value;
        e[8].innerHTML = aA[8].value;
        e[9].innerHTML = aA[9].value;

        f[1].innerHTML = bA[1].value;
        f[2].innerHTML = bA[2].value;
        f[3].innerHTML = bA[3].value;
        f[4].innerHTML = bA[4].value;
        f[5].innerHTML = bA[5].value;
        f[6].innerHTML = bA[6].value;
        f[7].innerHTML = bA[7].value;
        f[8].innerHTML = bA[8].value;
        f[9].innerHTML = bA[9].value;

        g[1].innerHTML = cA[1].value;
        g[2].innerHTML = cA[2].value;
        g[3].innerHTML = cA[3].value;
        g[4].innerHTML = cA[4].value;
        g[5].innerHTML = cA[5].value;
        g[6].innerHTML = cA[6].value;
        g[7].innerHTML = cA[7].value;
        g[8].innerHTML = cA[8].value;
        g[9].innerHTML = cA[9].value;

        h[1].innerHTML = bA[1].value * sand.value / 100;
        h[2].innerHTML = bA[2].value * sand.value / 100;
        h[3].innerHTML = bA[3].value * sand.value / 100;
        h[4].innerHTML = bA[4].value * sand.value / 100;
        h[5].innerHTML = bA[5].value * sand.value / 100;
        h[6].innerHTML = bA[6].value * sand.value / 100;
        h[7].innerHTML = bA[7].value * sand.value / 100;
        h[8].innerHTML = bA[8].value * sand.value / 100;
        h[9].innerHTML = bA[9].value * sand.value / 100;
        
        i[1].innerHTML = cA[1].value * gravel.value / 100;
        i[2].innerHTML = cA[2].value * gravel.value / 100;
        i[3].innerHTML = cA[3].value * gravel.value / 100;
        i[4].innerHTML = cA[4].value * gravel.value / 100;
        i[5].innerHTML = cA[5].value * gravel.value / 100;
        i[6].innerHTML = cA[6].value * gravel.value / 100;
        i[7].innerHTML = cA[7].value * gravel.value / 100;
        i[8].innerHTML = cA[8].value * gravel.value / 100;
        i[9].innerHTML = cA[9].value * gravel.value / 100;

        setTimeout(() =>{
            j[1].innerHTML = Number(h[1].innerHTML) + Number(i[1].innerHTML);
            j[2].innerHTML = Number(h[2].innerHTML) + Number(i[2].innerHTML);
            j[3].innerHTML = Number(h[3].innerHTML) + Number(i[3].innerHTML);
            j[4].innerHTML = Number(h[4].innerHTML) + Number(i[4].innerHTML);
            j[5].innerHTML = Number(h[5].innerHTML) + Number(i[5].innerHTML);
            j[6].innerHTML = Number(h[6].innerHTML) + Number(i[6].innerHTML);
            j[7].innerHTML = Number(h[7].innerHTML) + Number(i[7].innerHTML);
            j[8].innerHTML = Number(h[8].innerHTML) + Number(i[8].innerHTML);
            j[9].innerHTML = Number(h[9].innerHTML) + Number(i[9].innerHTML);
            setTimeout(() =>{
                k[9].innerHTML = Number(j[9].innerHTML) - Number(j[8].innerHTML);
                k[8].innerHTML = Number(j[8].innerHTML) - Number(j[7].innerHTML);
                k[7].innerHTML = Number(j[7].innerHTML) - Number(j[6].innerHTML);
                k[6].innerHTML = Number(j[6].innerHTML) - Number(j[5].innerHTML);
                k[5].innerHTML = Number(j[5].innerHTML) - Number(j[4].innerHTML);
                k[4].innerHTML = Number(j[4].innerHTML) - Number(j[3].innerHTML);
                k[3].innerHTML = Number(j[3].innerHTML) - Number(j[2].innerHTML);
                k[2].innerHTML = Number(j[2].innerHTML) - Number(j[1].innerHTML);
                k[1].innerHTML = Number(j[1].innerHTML);
                setTimeout(() =>{
                    for (let n = 1; n < 10; n++) {
                        let result = Number(k[n].innerHTML) * dA[n].value;
                        m[n].innerHTML = result.toFixed(3);
                    }
                }, 10)
            }, 10)
        }, 10)
    } 
    else if (columns === 8 && basics && eightFilled) {
        er.style.opacity = 0;
        aaA.innerHTML =  '%رمل' + sand.value;
        aaB.innerHTML = '%زلط' + gravel.value;
        e[2].innerHTML = aA[2].value;
        e[3].innerHTML = aA[3].value;
        e[4].innerHTML = aA[4].value;
        e[5].innerHTML = aA[5].value;
        e[6].innerHTML = aA[6].value;
        e[7].innerHTML = aA[7].value;
        e[8].innerHTML = aA[8].value;
        e[9].innerHTML = aA[9].value;

        f[2].innerHTML = bA[2].value;
        f[3].innerHTML = bA[3].value;
        f[4].innerHTML = bA[4].value;
        f[5].innerHTML = bA[5].value;
        f[6].innerHTML = bA[6].value;
        f[7].innerHTML = bA[7].value;
        f[8].innerHTML = bA[8].value;
        f[9].innerHTML = bA[9].value;

        g[2].innerHTML = cA[2].value;
        g[3].innerHTML = cA[3].value;
        g[4].innerHTML = cA[4].value;
        g[5].innerHTML = cA[5].value;
        g[6].innerHTML = cA[6].value;
        g[7].innerHTML = cA[7].value;
        g[8].innerHTML = cA[8].value;
        g[9].innerHTML = cA[9].value;

        h[2].innerHTML = bA[2].value * sand.value / 100;
        h[3].innerHTML = bA[3].value * sand.value / 100;
        h[4].innerHTML = bA[4].value * sand.value / 100;
        h[5].innerHTML = bA[5].value * sand.value / 100;
        h[6].innerHTML = bA[6].value * sand.value / 100;
        h[7].innerHTML = bA[7].value * sand.value / 100;
        h[8].innerHTML = bA[8].value * sand.value / 100;
        h[9].innerHTML = bA[9].value * sand.value / 100;
        
        i[2].innerHTML = cA[2].value * gravel.value / 100;
        i[3].innerHTML = cA[3].value * gravel.value / 100;
        i[4].innerHTML = cA[4].value * gravel.value / 100;
        i[5].innerHTML = cA[5].value * gravel.value / 100;
        i[6].innerHTML = cA[6].value * gravel.value / 100;
        i[7].innerHTML = cA[7].value * gravel.value / 100;
        i[8].innerHTML = cA[8].value * gravel.value / 100;
        i[9].innerHTML = cA[9].value * gravel.value / 100;

        setTimeout(() =>{
            j[2].innerHTML = Number(h[2].innerHTML) + Number(i[2].innerHTML);
            j[3].innerHTML = Number(h[3].innerHTML) + Number(i[3].innerHTML);
            j[4].innerHTML = Number(h[4].innerHTML) + Number(i[4].innerHTML);
            j[5].innerHTML = Number(h[5].innerHTML) + Number(i[5].innerHTML);
            j[6].innerHTML = Number(h[6].innerHTML) + Number(i[6].innerHTML);
            j[7].innerHTML = Number(h[7].innerHTML) + Number(i[7].innerHTML);
            j[8].innerHTML = Number(h[8].innerHTML) + Number(i[8].innerHTML);
            j[9].innerHTML = Number(h[9].innerHTML) + Number(i[9].innerHTML);
            setTimeout(() =>{
                k[9].innerHTML = Number(j[9].innerHTML) - Number(j[8].innerHTML);
                k[8].innerHTML = Number(j[8].innerHTML) - Number(j[7].innerHTML);
                k[7].innerHTML = Number(j[7].innerHTML) - Number(j[6].innerHTML);
                k[6].innerHTML = Number(j[6].innerHTML) - Number(j[5].innerHTML);
                k[5].innerHTML = Number(j[5].innerHTML) - Number(j[4].innerHTML);
                k[4].innerHTML = Number(j[4].innerHTML) - Number(j[3].innerHTML);
                k[3].innerHTML = Number(j[3].innerHTML) - Number(j[2].innerHTML);
                k[2].innerHTML = Number(j[2].innerHTML);
                setTimeout(() =>{
                    for (let n = 2; n < 10; n++) {
                        let result = Number(k[n].innerHTML) * dA[n].value;
                        m[n].innerHTML = result.toFixed(3);
                    }
                }, 10)
            }, 10)
        }, 10)
    } 
    else if (columns === 7 && basics && sevenFilled) {
        er.style.opacity = 0;
        aaA.innerHTML =  '%رمل' + sand.value;
        aaB.innerHTML = '%زلط' + gravel.value;
        e[3].innerHTML = aA[3].value;
        e[4].innerHTML = aA[4].value;
        e[5].innerHTML = aA[5].value;
        e[6].innerHTML = aA[6].value;
        e[7].innerHTML = aA[7].value;
        e[8].innerHTML = aA[8].value;
        e[9].innerHTML = aA[9].value;

        f[3].innerHTML = bA[3].value;
        f[4].innerHTML = bA[4].value;
        f[5].innerHTML = bA[5].value;
        f[6].innerHTML = bA[6].value;
        f[7].innerHTML = bA[7].value;
        f[8].innerHTML = bA[8].value;
        f[9].innerHTML = bA[9].value;

        g[3].innerHTML = cA[3].value;
        g[4].innerHTML = cA[4].value;
        g[5].innerHTML = cA[5].value;
        g[6].innerHTML = cA[6].value;
        g[7].innerHTML = cA[7].value;
        g[8].innerHTML = cA[8].value;
        g[9].innerHTML = cA[9].value;

        h[3].innerHTML = bA[3].value * sand.value / 100;
        h[4].innerHTML = bA[4].value * sand.value / 100;
        h[5].innerHTML = bA[5].value * sand.value / 100;
        h[6].innerHTML = bA[6].value * sand.value / 100;
        h[7].innerHTML = bA[7].value * sand.value / 100;
        h[8].innerHTML = bA[8].value * sand.value / 100;
        h[9].innerHTML = bA[9].value * sand.value / 100;
        
        i[3].innerHTML = cA[3].value * gravel.value / 100;
        i[4].innerHTML = cA[4].value * gravel.value / 100;
        i[5].innerHTML = cA[5].value * gravel.value / 100;
        i[6].innerHTML = cA[6].value * gravel.value / 100;
        i[7].innerHTML = cA[7].value * gravel.value / 100;
        i[8].innerHTML = cA[8].value * gravel.value / 100;
        i[9].innerHTML = cA[9].value * gravel.value / 100;

        setTimeout(() =>{
            j[3].innerHTML = Number(h[3].innerHTML) + Number(i[3].innerHTML);
            j[4].innerHTML = Number(h[4].innerHTML) + Number(i[4].innerHTML);
            j[5].innerHTML = Number(h[5].innerHTML) + Number(i[5].innerHTML);
            j[6].innerHTML = Number(h[6].innerHTML) + Number(i[6].innerHTML);
            j[7].innerHTML = Number(h[7].innerHTML) + Number(i[7].innerHTML);
            j[8].innerHTML = Number(h[8].innerHTML) + Number(i[8].innerHTML);
            j[9].innerHTML = Number(h[9].innerHTML) + Number(i[9].innerHTML);
            setTimeout(() =>{
                k[9].innerHTML = Number(j[9].innerHTML) - Number(j[8].innerHTML);
                k[8].innerHTML = Number(j[8].innerHTML) - Number(j[7].innerHTML);
                k[7].innerHTML = Number(j[7].innerHTML) - Number(j[6].innerHTML);
                k[6].innerHTML = Number(j[6].innerHTML) - Number(j[5].innerHTML);
                k[5].innerHTML = Number(j[5].innerHTML) - Number(j[4].innerHTML);
                k[4].innerHTML = Number(j[4].innerHTML) - Number(j[3].innerHTML);
                k[3].innerHTML = Number(j[3].innerHTML);
                setTimeout(() =>{
                    for (let n = 3; n < 10; n++) {
                        let result = Number(k[n].innerHTML) * dA[n].value;
                        m[n].innerHTML = result.toFixed(3);
                    }
                }, 10)
            }, 10)
        }, 10)
    } 
    else if (columns === 6 && basics && sixFilled) {
        er.style.opacity = 0;
        aaA.innerHTML =  '%رمل' + sand.value;
        aaB.innerHTML = '%زلط' + gravel.value;
        e[4].innerHTML = aA[4].value;
        e[5].innerHTML = aA[5].value;
        e[6].innerHTML = aA[6].value;
        e[7].innerHTML = aA[7].value;
        e[8].innerHTML = aA[8].value;
        e[9].innerHTML = aA[9].value;

        f[4].innerHTML = bA[4].value;
        f[5].innerHTML = bA[5].value;
        f[6].innerHTML = bA[6].value;
        f[7].innerHTML = bA[7].value;
        f[8].innerHTML = bA[8].value;
        f[9].innerHTML = bA[9].value;

        g[4].innerHTML = cA[4].value;
        g[5].innerHTML = cA[5].value;
        g[6].innerHTML = cA[6].value;
        g[7].innerHTML = cA[7].value;
        g[8].innerHTML = cA[8].value;
        g[9].innerHTML = cA[9].value;

        h[4].innerHTML = bA[4].value * sand.value / 100;
        h[5].innerHTML = bA[5].value * sand.value / 100;
        h[6].innerHTML = bA[6].value * sand.value / 100;
        h[7].innerHTML = bA[7].value * sand.value / 100;
        h[8].innerHTML = bA[8].value * sand.value / 100;
        h[9].innerHTML = bA[9].value * sand.value / 100;
        
        i[4].innerHTML = cA[4].value * gravel.value / 100;
        i[5].innerHTML = cA[5].value * gravel.value / 100;
        i[6].innerHTML = cA[6].value * gravel.value / 100;
        i[7].innerHTML = cA[7].value * gravel.value / 100;
        i[8].innerHTML = cA[8].value * gravel.value / 100;
        i[9].innerHTML = cA[9].value * gravel.value / 100;

        setTimeout(() =>{
            j[4].innerHTML = Number(h[4].innerHTML) + Number(i[4].innerHTML);
            j[5].innerHTML = Number(h[5].innerHTML) + Number(i[5].innerHTML);
            j[6].innerHTML = Number(h[6].innerHTML) + Number(i[6].innerHTML);
            j[7].innerHTML = Number(h[7].innerHTML) + Number(i[7].innerHTML);
            j[8].innerHTML = Number(h[8].innerHTML) + Number(i[8].innerHTML);
            j[9].innerHTML = Number(h[9].innerHTML) + Number(i[9].innerHTML);
            setTimeout(() =>{
                k[9].innerHTML = Number(j[9].innerHTML) - Number(j[8].innerHTML);
                k[8].innerHTML = Number(j[8].innerHTML) - Number(j[7].innerHTML);
                k[7].innerHTML = Number(j[7].innerHTML) - Number(j[6].innerHTML);
                k[6].innerHTML = Number(j[6].innerHTML) - Number(j[5].innerHTML);
                k[5].innerHTML = Number(j[5].innerHTML) - Number(j[4].innerHTML);
                k[4].innerHTML = Number(j[4].innerHTML);
                setTimeout(() =>{
                    for (let n = 4; n < 10; n++) {
                        let result = Number(k[n].innerHTML) * dA[n].value;
                        m[n].innerHTML = result.toFixed(3);
                    }
                }, 10)
            }, 10)
        }, 10)
    } 
    else {
        er.style.opacity = 1;
    }
}

run.addEventListener('click', theMath)