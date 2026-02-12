// JavaScript Document

function mosaic(container, gridsize, width, height){
	
	this.gridSize = gridsize;
	this.width = width;
	this.height = height;
	var cols = Math.floor(this.width/this.gridSize);
	var rows = Math.floor(this.height/this.gridSize);
	
	//alert('rows: '+rows+'; cols: '+cols);
	var totalTiles = cols * rows;
	var tiles = new Array();
	
	// LETS BUILD THOSE TILES
	for ( var num = 1; num <= totalTiles; num++ ){
		//var tile = new tileSprite(container,1,'#18A3FF',1,'images/layout/bitreel01.gif', 0, 0);
		tiles[num] = new tileSprite(container, num, '#18A3FF', 0); //hidden..
		//tiles[num] = 'tile_'+num;
	}
	
	this.init = function(pageElements){
		//alert(tiles[1].sprite.html());
		//alert(tiles);
		// bring in the tiles
		jQuery.fjTimerEach({
			interval: 5,
			//pace of entry
			tick: function(counter, tile) {
				if(tile){
					//alert("tick:" + counter + " - " + tile.sprite.html());
					tile.fadeIt(1);
					
				}
			},
			array: tiles, 
			onComplete: function() { 
				//alert(pageElements); 
				jQuery.fjTimerEach({
					interval: 500,
					tick: function(counter, object) {
							//alert("tick:" + counter + " - " + object + " - " + object[5]);
							//fadeTiles (element, startX, startY, endX, endY, targetOpacity);
							fadeTiles(object[0], object[1], object[2], object[3], object[4], object[5]);
					},
					array: pageElements
					
				});
				
			} 
			
		});
		
	} 
	
	function fadeTiles (element, startX, startY, endX, endY, targetOpacity){
		
		//var blockWidth = endX - startX;
		//var blockHeight = endY - startY;
		
		var blockGroup = new Array();
		
		// row by row..
		for( var y = startY; y < endY; y++ ) {
			for( var x = startX; x < endX; x++ ) {
				//alert('2. '+cols);
				blockGroup.push( tiles[ parseInt( (cols*y)+(x+1) ) ] );
			}
		}
		
		//alert(blockGroup);
		jQuery.fjTimerEach({ 

			interval: 5, 
			tick: function(counter, object) { 
				//alert("tick:" + counter + " - " + object); 
				object.fadeIt(targetOpacity);
			}, 
			array: blockGroup,
			onComplete: function() {
				//alert(element);
				if(element != null){
					$(element).fadeIn();
					//alert($(element))
				}else{
					//mcTileUpdate($('#tile_33'), '#013958', 'images/layout/bitreel01.gif', 1, 0);
					//runReel('images/layout/bitreel01.gif', $('#tile_33'), '#013958');
					//alert('NO '+$(element))
				}
			}
		});
	
		
	}
	
		
}