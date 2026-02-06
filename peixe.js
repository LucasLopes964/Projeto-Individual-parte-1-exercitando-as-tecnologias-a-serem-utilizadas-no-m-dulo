var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,

    scene:{
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var peixinho_rosa;
var bolado;

function preload() {
this.load.image('mar', 'assets/bg_azul-claro.png');
this.load.image('logo', 'assets/logo-inteli_azul.png');
this.load.image('peixe', 'assets/peixes/baiacu.png');
this.load.image('ed', 'assets/edgar.png');
}

function create() {
	this.add.image(400, 300, 'mar');
	this.add.image(400,525, 'logo').setScale(0.5);

	peixinho_rosa = this.add.image(400, 300, 'peixe').setOrigin(0.5, 0.5).setFlip(true, false);
	peixinho_rosa.setDepth(1);

	bolado = this.add.image(500, 200, 'ed').setOrigin(0.5, 0.5).setFlip(false, false);
	bolado.setScale(0.7);
	bolado.setDepth(2);
}

function update() {

peixinho_rosa.x = this.input.x;
peixinho_rosa.y = this.input.y;
}