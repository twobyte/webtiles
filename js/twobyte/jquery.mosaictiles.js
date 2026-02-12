// JavaScript Document

(function($){
	$.fn.extend({ 
		//plugin name - animatemenu
		mosaictiles: function(options) {

			//Settings list and the default values
			var defaults = {
				animatePadding: 60,
				defaultPadding: 10,
				evenColor: '#ccc',
				oddColor: '#eee',
				gridsize: 50, 
				width: 850, 
				height: 500
			};
			
			var config = $.extend(defaults, options);
		
    		return this.each(function() {
				
				//Assign current element to variable, in this case is UL element
				var obj = $(this);				
				
				//Get all LI in the UL
				var items = $("li", obj);
				  
				//Change the color according to odd and even rows
				$("li:even", obj).css('background-color', config.evenColor);				
			 	$("li:odd", obj).css('background-color', config.oddColor);					  
				  
				//Attach mouseover and mouseout event to the LI  
				items.mouseover(function() {
					$(this).animate({paddingLeft: config.animatePadding}, 300);
					
				}).mouseout(function() {
					$(this).animate({paddingLeft: config.defaultPadding}, 300);
				});
				
    		});
    	}
	});
})(jQuery);


