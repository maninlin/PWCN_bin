<?php
/**
 * Keep a useskin=penwiki-mannin preview across redirects that drop the query parameter.
 *
 * Search "go" sends the reader to the article URL and MediaWiki does not copy
 * useskin onto that redirect. This remembers a preview that already started
 * with useskin=penwiki-mannin, and clears that memory when another skin is requested.
 *
 * @file
 */

class PenwikiManninHooks {
	private const COOKIE = 'penwiki_mannin_preview';

	/**
	 * @param IContextSource $context
	 * @param null|string|Skin &$skin
	 * @return void
	 */
	public static function onRequestContextCreateSkin( $context, &$skin ) {
		$request = $context->getRequest();
		$requested = $request->getRawVal( 'useskin' );

		if ( is_string( $requested ) && $requested !== '' ) {
			$normalized = Skin::normalizeKey( $requested );
			self::rememberPreview( $request, $normalized === 'penwiki-mannin' );
			return;
		}

		if ( $request->getCookie( self::COOKIE ) === '1' ) {
			$skin = 'penwiki-mannin';
		}
	}

	/**
	 * @param WebRequest $request
	 * @param bool $on
	 * @return void
	 */
	private static function rememberPreview( $request, $on ) {
		$request->response()->setCookie(
			self::COOKIE,
			$on ? '1' : '',
			$on ? null : time() - 3600,
			[
				'path' => '/penwiki',
				'httponly' => true,
				'samesite' => 'Lax',
			]
		);
	}
}
