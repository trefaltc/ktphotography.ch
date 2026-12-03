jQuery(function ($) {
	$.supersized({
		// Functionality
		slideshow: 1,			// Slideshow on/off
		autoplay: 0,			// Slideshow starts playing automatically
		start_slide: 1,			// Start slide (0 is random)
		stop_loop: 0,			// Pauses slideshow on last slide
		random: 0,			// Randomize slide order (Ignores start slide)
		slide_interval: 6000,		// Length between transitions
		transition: 1, 			// 0-None, 1-Fade, 2-Slide Top, 3-Slide Right, 4-Slide Bottom, 5-Slide Left, 6-Carousel Right, 7-Carousel Left
		transition_speed: 1000,		// Speed of transition
		new_window: 0,			// Image links open in new window/tab
		pause_hover: 0,			// Pause slideshow on hover
		keyboard_nav: 1,			// Keyboard navigation on/off
		performance: 1,			// 0-Normal, 1-Hybrid speed/quality, 2-Optimizes image quality, 3-Optimizes transition speed // (Only works for Firefox/IE, not Webkit)
		image_protect: 1,			// Disables image dragging and right click with Javascript
															   
		// Size & Position						   
		min_width: 0,			// Min width allowed (in pixels)
		min_height: 0,			// Min height allowed (in pixels)
		vertical_center: 1,			// Vertically center background
		horizontal_center: 1,			// Horizontally center background
		fit_always: 1,			// Image will never exceed browser width or height (Ignores min. dimensions)
		fit_portrait: 0,			// Portrait images will not exceed browser height
		fit_landscape: 0,			// Landscape images will not exceed browser width
															   
		// Components							
		slide_links: 'blank',	// Individual links for each slide (Options: false, 'number', 'name', 'blank')
		thumb_links: 1,			// Individual thumb links for each slide
		thumbnail_navigation: 1,			// Thumbnail navigation
	
		slides: [
			{image : './portfolio/atomium.jpg', thumb : './portfolio/thumbs/atomium.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/birthday.jpg', thumb : './portfolio/thumbs/birthday.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/brick.jpg', thumb : './portfolio/thumbs/brick.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/bridge.jpg', thumb : './portfolio/thumbs/bridge.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/dandelion.jpg', thumb : './portfolio/thumbs/dandelion.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/fairground.jpg', thumb : './portfolio/thumbs/fairground.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/feather.jpg', thumb : './portfolio/thumbs/feather.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/feather2.jpg', thumb : './portfolio/thumbs/feather2.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/ice.jpg', thumb : './portfolio/thumbs/ice.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/insect.jpg', thumb : './portfolio/thumbs/insect.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/mikado.jpg', thumb : './portfolio/thumbs/mikado.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/morningtree.jpg', thumb : './portfolio/thumbs/morningtree.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/mountains.jpg', thumb : './portfolio/thumbs/mountains.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/olivia1.jpg', thumb : './portfolio/thumbs/olivia1.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/otter.jpg', thumb : './portfolio/thumbs/otter.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/slate.jpg', thumb : './portfolio/thumbs/slate.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/twoseals.jpg', thumb : './portfolio/thumbs/twoseals.jpg', url : 'porfoliogallery.html'},
			{image : './portfolio/woodpile.jpg', thumb : './portfolio/thumbs/woodpile.jpg', url : 'porfoliogallery.html'}
		]
  });
});