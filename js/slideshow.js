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
			{image : './artforsale/icebubbles_s_w.jpg', thumb : './artforsale/thumbs/icebubbles_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/purpleflower_s_w.jpg', thumb : './artforsale/thumbs/purpleflower_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/waterworld_s_w.jpg', thumb : './artforsale/thumbs/waterworld_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/tropicalleaf_s_w.jpg', thumb : './artforsale/thumbs/tropicalleaf_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/spiralstaircase_s_w.jpg', thumb : './artforsale/thumbs/spiralstaircase_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/leafinpond_s_w.jpg', thumb : './artforsale/thumbs/leafinpond_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/waterwall_s_w.jpg', thumb : './artforsale/thumbs/waterwall_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/lemon_s_w.jpg', thumb : './artforsale/thumbs/lemon_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/nymph_s_w.jpg', thumb : './artforsale/thumbs/nymph_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/window_s_w.jpg', thumb : './artforsale/thumbs/window_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/locomotive_s_w.jpg', thumb : './artforsale/thumbs/locomotive_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/blackbeauty_s_w.jpg', thumb : './artforsale/thumbs/blackbeauty_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/pond_s_w.jpg', thumb : './artforsale/thumbs/pond_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/pond_reflection_2_s_w.jpg', thumb : './artforsale/thumbs/pond_reflection_2_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/seal_s_w.jpg', thumb : './artforsale/thumbs/seal_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/lily_s_w.jpg', thumb : './artforsale/thumbs/lily_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/icebridge_s_w.jpg', thumb : './artforsale/thumbs/icebridge_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/luganolake_s_w.jpg', thumb : './artforsale/thumbs/luganolake_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/agapanthus_s_w.jpg', thumb : './artforsale/thumbs/agapanthus_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/greenbromeliad_s_w.jpg', thumb : './artforsale/thumbs/greenbromeliad_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/door_s_w.jpg', thumb : './artforsale/thumbs/door_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/swing_s_w.jpg', thumb : './artforsale/thumbs/swing_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/cherub_s_w.jpg', thumb : './artforsale/thumbs/cherub_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/butterflygreen_s_w.jpg', thumb : './artforsale/thumbs/butterflygreen_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/echinacea_s_w.jpg', thumb : './artforsale/thumbs/echinacea_s_w.jpg', url : 'artforsalegallery.html'},
			{image : './artforsale/sunflowers_s_w.jpg', thumb : './artforsale/thumbs/sunflowers_s_w.jpg', url : 'artforsalegallery.html'}
			]
  });
});