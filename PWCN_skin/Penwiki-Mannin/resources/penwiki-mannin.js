( function () {
	function start() {
		keepPreview();
		placeEditButton();
		watchEditorToolbar();
		bindNav();
		bindAccount();
		bindToc();
		markCurrentNav();
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}

	function keepPreview() {
		var fromQuery = new URLSearchParams( window.location.search ).get( 'useskin' ) === 'penwiki-mannin';
		if ( !fromQuery && !document.body.classList.contains( 'penwiki-mannin-preview' ) ) {
			return;
		}

		var form = document.getElementById( 'searchform' );
		if ( form && !form.querySelector( 'input[name="useskin"]' ) ) {
			var hidden = document.createElement( 'input' );
			hidden.type = 'hidden';
			hidden.name = 'useskin';
			hidden.value = 'penwiki-mannin';
			form.appendChild( hidden );
		}

		Array.prototype.forEach.call( document.querySelectorAll( 'a[href]' ), function ( link ) {
			var href = link.getAttribute( 'href' );
			if ( !href || href.charAt( 0 ) === '#' || href.indexOf( 'javascript:' ) === 0 ) {
				return;
			}
			if ( href.indexOf( '/penwiki/' ) !== 0 && href.indexOf( 'index.php' ) === -1 ) {
				return;
			}
			if ( href.indexOf( 'useskin=' ) !== -1 ) {
				return;
			}
			link.setAttribute( 'href', href + ( href.indexOf( '?' ) === -1 ? '?' : '&' ) + 'useskin=penwiki-mannin' );
		} );
	}

	function isPortraitNavMode() {
		return window.matchMedia( '(orientation: portrait)' ).matches;
	}

	function isLandscapeRails() {
		return window.matchMedia( '(orientation: landscape)' ).matches;
	}

	function bindNav() {
		var check = document.getElementById( 'penwiki-mannin-nav-check' );
		var toggle = document.querySelector( '.penwiki-mannin-nav-toggle' );
		var header = document.querySelector( '.penwiki-mannin-header' );
		var orientation = window.matchMedia( '(orientation: portrait)' );
		if ( !check || !toggle ) {
			return;
		}

		function syncHeaderOverlayInset() {
			if ( !header ) {
				return;
			}
			document.documentElement.style.setProperty(
				'--penwiki-mannin-header-overlay-inset',
				header.offsetHeight + 'px'
			);
		}

		function syncNav() {
			var overlayOpen = check.checked && isPortraitNavMode();
			toggle.setAttribute( 'aria-expanded', overlayOpen ? 'true' : 'false' );
			if ( isLandscapeRails() && check.checked ) {
				check.checked = false;
			}
			syncHeaderOverlayInset();
		}

		function setNav( open ) {
			if ( isLandscapeRails() ) {
				check.checked = false;
				syncNav();
				return;
			}
			check.checked = open;
			syncNav();
		}

		syncNav();
		syncHeaderOverlayInset();
		check.addEventListener( 'change', syncNav );
		window.addEventListener( 'resize', syncHeaderOverlayInset );
		function onOrientationChange() {
			syncNav();
			syncHeaderOverlayInset();
		}
		if ( orientation.addEventListener ) {
			orientation.addEventListener( 'change', onOrientationChange );
		} else if ( orientation.addListener ) {
			orientation.addListener( onOrientationChange );
		}

		toggle.addEventListener( 'keydown', function ( event ) {
			if ( event.key === 'Enter' || event.key === ' ' ) {
				event.preventDefault();
				setNav( !check.checked );
			}
		} );

		var close = document.querySelector( '.penwiki-mannin-nav-close' );
		if ( close ) {
			close.addEventListener( 'keydown', function ( event ) {
				if ( event.key === 'Enter' || event.key === ' ' ) {
					event.preventDefault();
					setNav( false );
					toggle.focus();
				}
			} );
		}

		document.addEventListener( 'keydown', function ( event ) {
			if ( event.key === 'Escape' && check.checked && isPortraitNavMode() ) {
				setNav( false );
				toggle.focus();
			}
		} );

		Array.prototype.forEach.call( document.querySelectorAll( 'a[href="#penwiki-mannin-sidebar"]' ), function ( link ) {
			link.addEventListener( 'click', function () {
				if ( isLandscapeRails() ) {
					return;
				}
				setNav( true );
			} );
		} );

		Array.prototype.forEach.call( document.querySelectorAll( '.penwiki-mannin-sidebar a[href]' ), function ( link ) {
			link.addEventListener( 'click', function () {
				if ( !isPortraitNavMode() ) {
					return;
				}
				setNav( false );
			} );
		} );
	}

	function placeDisambigHelp() {
		var tools = document.querySelector( '.penwiki-mannin-page-tools' );
		var help = document.querySelector( '.penwiki-disambig-help' );
		if ( !tools || !help || !tools.parentNode ) {
			return;
		}
		if ( help.previousElementSibling !== tools ) {
			tools.parentNode.insertBefore( help, tools.nextSibling );
		}
		if ( help.classList.contains( 've-init-mw-desktopArticleTarget-uneditableContent' ) ) {
			help.classList.remove( 've-init-mw-desktopArticleTarget-uneditableContent' );
		}
		if ( help.style.pointerEvents !== 'auto' ) {
			help.style.pointerEvents = 'auto';
		}
	}

	function placeEditorToolbar() {
		var tools = document.querySelector( '.penwiki-mannin-page-tools' );
		var toolbar = document.querySelector( '.ve-init-mw-desktopArticleTarget-toolbar' );
		var help = document.querySelector( '.penwiki-disambig-help' );
		var anchor;
		if ( !tools || !toolbar || !tools.parentNode ) {
			placeDisambigHelp();
			return;
		}
		placeDisambigHelp();
		anchor = ( help && help.parentNode === tools.parentNode ) ? help : tools;
		if ( toolbar.previousElementSibling === anchor ) {
			return;
		}
		tools.parentNode.insertBefore( toolbar, anchor.nextSibling );
	}

	function watchEditorToolbar() {
		var root = document.getElementById( 'content' );
		if ( !root || root.getAttribute( 'data-penwiki-toolbar-watch' ) === '1' ) {
			placeEditorToolbar();
			return;
		}
		root.setAttribute( 'data-penwiki-toolbar-watch', '1' );
		placeEditorToolbar();
		var observer = new MutationObserver( function () {
			placeEditorToolbar();
		} );
		observer.observe( root, { childList: true, subtree: true } );
		if ( window.mw && mw.hook ) {
			mw.hook( 've.activationComplete' ).add( placeEditorToolbar );
		}
	}

	function placeEditButton() {
		var item = document.getElementById( 'ca-ve-edit' ) || document.getElementById( 'ca-edit' );
		var talk = document.getElementById( 'ca-talk' );
		var pageTab = document.getElementById( 'ca-nstab-main' ) ||
			document.querySelector( '#p-namespaces li[id^="ca-nstab-"]' );
		var list = ( talk && talk.parentElement ) || ( pageTab && pageTab.parentElement );
		var link;
		if ( !item || !list ) {
			return;
		}
		item.classList.add( 'penwiki-mannin-edit-primary' );
		link = item.querySelector( 'a' );
		if ( link ) {
			link.textContent = '编辑';
			link.setAttribute( 'aria-label', '编辑' );
		}
		if ( talk && talk.parentElement === list ) {
			list.insertBefore( item, talk );
		} else if ( pageTab && pageTab.parentElement === list ) {
			list.insertBefore( item, pageTab.nextSibling );
		}
	}

	function bindAccount() {
		var wrap = document.querySelector( '.penwiki-mannin-account' );
		var toggle = document.querySelector( '.penwiki-mannin-account-toggle' );
		var menu = document.getElementById( 'penwiki-mannin-account-menu' );
		if ( !wrap || !toggle || !menu ) {
			return;
		}

		function isOpen() {
			return toggle.getAttribute( 'aria-expanded' ) === 'true';
		}

		function setOpen( open ) {
			toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			wrap.classList.toggle( 'is-open', open );
			if ( open ) {
				menu.removeAttribute( 'hidden' );
			} else {
				menu.setAttribute( 'hidden', '' );
			}
		}

		toggle.addEventListener( 'click', function ( event ) {
			event.stopPropagation();
			setOpen( !isOpen() );
		} );

		toggle.addEventListener( 'keydown', function ( event ) {
			if ( event.key === 'ArrowDown' && !isOpen() ) {
				event.preventDefault();
				setOpen( true );
				var first = menu.querySelector( 'a[href]' );
				if ( first ) {
					first.focus();
				}
			}
		} );

		document.addEventListener( 'click', function ( event ) {
			if ( isOpen() && !wrap.contains( event.target ) ) {
				setOpen( false );
			}
		} );

		document.addEventListener( 'keydown', function ( event ) {
			if ( event.key === 'Escape' && isOpen() ) {
				setOpen( false );
				toggle.focus();
			}
		} );
	}

	function pageKey( url ) {
		var title = url.searchParams.get( 'title' );
		if ( title ) {
			return decodeURIComponent( title ).replace( / /g, '_' );
		}
		var path = url.pathname.replace( /\/+$/, '' );
		var last = path.split( '/' ).pop() || '';
		try {
			last = decodeURIComponent( last );
		} catch ( err ) {
			// Keep the raw path segment when it is not valid URI encoding.
		}
		return last.replace( / /g, '_' );
	}

	function isCurrentNavLink( url, here ) {
		if ( pageKey( url ) !== pageKey( here ) ) {
			return false;
		}
		var action = url.searchParams.get( 'action' );
		if ( action && action !== 'view' ) {
			return false;
		}
		if ( url.searchParams.get( 'veaction' ) ) {
			return false;
		}
		var oldid = url.searchParams.get( 'oldid' );
		if ( oldid && oldid !== here.searchParams.get( 'oldid' ) ) {
			return false;
		}
		return true;
	}

	function markCurrentNav() {
		var here;
		try {
			here = new URL( window.location.href );
		} catch ( err ) {
			return;
		}
		var hereKey = pageKey( here );
		if ( !hereKey ) {
			return;
		}
		Array.prototype.forEach.call(
			document.querySelectorAll( '.penwiki-mannin-sidebar .penwiki-mannin-portlet-list a[href]' ),
			function ( link ) {
				var url;
				try {
					url = new URL( link.href, here.origin );
				} catch ( err ) {
					return;
				}
				if ( isCurrentNavLink( url, here ) ) {
					link.classList.add( 'is-current' );
					link.setAttribute( 'aria-current', 'page' );
				}
			}
		);
	}

	function bindToc() {
		var fold = document.getElementById( 'penwiki-mannin-toc-fold' );
		var links = document.querySelectorAll( '.penwiki-mannin-toc-link' );
		var layout = window.matchMedia( '(orientation: portrait)' );

		function syncTocFold() {
			if ( !fold ) {
				return;
			}
			if ( isLandscapeRails() ) {
				fold.setAttribute( 'open', '' );
			} else {
				fold.removeAttribute( 'open' );
			}
		}

		syncTocFold();
		if ( layout.addEventListener ) {
			layout.addEventListener( 'change', syncTocFold );
		} else if ( layout.addListener ) {
			layout.addListener( syncTocFold );
		}

		if ( !links.length || !window.IntersectionObserver ) {
			return;
		}

		var byId = {};
		Array.prototype.forEach.call( links, function ( link ) {
			var id = decodeURIComponent( ( link.getAttribute( 'href' ) || '' ).replace( /^#/, '' ) );
			if ( id ) {
				byId[id] = link;
			}
		} );

		var current = null;
		var observer = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( !entry.isIntersecting ) {
					return;
				}
				var link = byId[entry.target.id];
				if ( !link || link === current ) {
					return;
				}
				if ( current ) {
					current.classList.remove( 'is-current' );
					current.removeAttribute( 'aria-current' );
				}
				link.classList.add( 'is-current' );
				link.setAttribute( 'aria-current', 'true' );
				current = link;
			} );
		}, {
			rootMargin: '0px 0px -70% 0px',
			threshold: 0
		} );

		Object.keys( byId ).forEach( function ( id ) {
			var heading = document.getElementById( id );
			if ( heading ) {
				observer.observe( heading );
			}
		} );
	}
}() );