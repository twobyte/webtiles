// JavaScript Document

function tileSprite(container, num, bgColour, opacity, bgImage, bgX, bgY, char){
	
	var gridSize = 50;
	
	// new tileSprite object
	this.num = num;
	this.bgColour = bgColour;
	this.bgImage = bgImage;
	this.bgX = bgX;
	this.bgY = bgY;
	this.opacity = opacity;
	this.char = char;
	
	this.id = 'tile_'+this.num;
	
	this.sprite = $('<div class="tile"> &nbsp;</div>').appendTo(container).attr('id', this.id);
	
	// fix the styles..
	var cssObj = {};
	if(this.opacity != undefined){
		cssObj.opacity = opacity;
	}
	if(this.bgX != undefined && this.bgY != undefined){
		var thisX = (-bgX * gridSize) - 2;
		var thisY = (-bgY * gridSize) - 2;
		cssObj.backgroundPosition = thisX+'px '+thisY+'px';
	}
	if(this.bgImage != undefined){
		cssObj.backgroundImage = "url("+bgImage+")";
	}
	this.sprite.css(cssObj);
	
	// add any characters
	if(this.char != undefined){
		// only one character allowed..
		this.char.substring(0, 1);
		this.sprite.html("<h1>"+this.char+'</h1>');
	}
	
	
	this.sprite.mouseenter(colRollEnter);
	this.sprite.mouseleave(colRollLeave);
	this.sprite.mousedown(colRollDown);
	this.sprite.mouseup(colRollUp);
	//fadeIn(targ, num);

	function colRollEnter() {
		$(this).animate( {backgroundColor: '#FED000'}, 500, 'linear');
		//alert(this);
	};
	
	function colRollLeave() {
		$(this).animate( {backgroundColor: bgColour}, 500, 'linear');
		//alert(this);
	};
	
	function colRollDown() {
		$(this).animate( {backgroundColor: '#FF0000'}, 500, 'linear');
		
		//alert(this.char);
	};
	
	function colRollUp() {
		$(this).animate( {backgroundColor: '#FED000'}, 500, 'linear');
		//alert(this);
	};
	
	
	this.fadeIt = function(opac){
		//alert(this + ' fadeIt');
		this.sprite.animate( {opacity: opac}, 500, 'linear');
		
	};
	
	
}