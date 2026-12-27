<?php
/**
 * Penwiki-Mannin skin for PenWikiCN.
 *
 * @file
 */

class SkinPenwikiMannin extends SkinMustache {
	/**
	 * @param OutputPage $out
	 * @return void
	 */
	public function initPage( OutputPage $out ) {
		parent::initPage( $out );
		$request = $this->getRequest();
		$requested = $request->getRawVal( 'useskin' );
		$fromQuery = is_string( $requested ) && Skin::normalizeKey( $requested ) === 'penwiki-mannin';
		$fromCookie = $request->getCookie( 'penwiki_mannin_preview' ) === '1';
		if ( $fromQuery || $fromCookie ) {
			$out->addBodyClasses( 'penwiki-mannin-preview' );
		}
	}

	/**
	 * @inheritDoc
	 */
	public function getTemplateData() {
		$data = parent::getTemplateData();
		$toc = $data['data-toc'] ?? [];
		$sections = $toc['array-sections'] ?? [];
		$count = (int) ( $toc['number-section-count'] ?? 0 );
		$long = $count > 12;

		$data['has-toc'] = $count > 0 && $sections && !$this->isEditingPage();
		$data['is-toc-long'] = $long;

		if ( $sections ) {
			$data['data-toc']['array-sections'] = $this->markSections( $sections, $long );
		}

		return $data;
	}

	/**
	 * Hide the article TOC while editing so it does not sit between the toolbar and the editor.
	 *
	 * @return bool
	 */
	private function isEditingPage() {
		$request = $this->getRequest();
		$action = $request->getVal( 'action' );
		$veaction = $request->getVal( 'veaction' );
		return in_array( $action, [ 'edit', 'submit' ], true ) || $veaction === 'edit';
	}

	/**
	 * Copy the long-TOC flag onto every section so the Mustache partial can read it.
	 *
	 * @param array $sections
	 * @param bool $long
	 * @return array
	 */
	private function markSections( array $sections, $long ) {
		foreach ( $sections as &$section ) {
			$section['is-toc-long'] = $long;
			if ( !empty( $section['array-sections'] ) ) {
				$section['array-sections'] = $this->markSections( $section['array-sections'], $long );
			}
		}
		unset( $section );

		return $sections;
	}
}
