import fontAwesome5BrandGlyphs from '@react-native-vector-icons/fontawesome5/glyphmaps/FontAwesome5_brand.json';
import fontAwesome5RegularGlyphs from '@react-native-vector-icons/fontawesome5/glyphmaps/FontAwesome5_regular.json';
import fontAwesome5SolidGlyphs from '@react-native-vector-icons/fontawesome5/glyphmaps/FontAwesome5_solid.json';
import { FontAwesome5 } from '@react-native-vector-icons/fontawesome5/static';
import fontAwesome6BrandGlyphs from '@react-native-vector-icons/fontawesome6/glyphmaps/FontAwesome6_brand.json';
import fontAwesome6RegularGlyphs from '@react-native-vector-icons/fontawesome6/glyphmaps/FontAwesome6_regular.json';
import fontAwesome6SolidGlyphs from '@react-native-vector-icons/fontawesome6/glyphmaps/FontAwesome6_solid.json';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6/static';
import fontAwesomeGlyphs from '@react-native-vector-icons/fontawesome/glyphmaps/FontAwesome.json';
import { FontAwesome } from '@react-native-vector-icons/fontawesome/static';
import ioniconsGlyphs from '@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import materialDesignGlyphs from '@react-native-vector-icons/material-design-icons/glyphmaps/MaterialDesignIcons.json';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import React from 'react';
import {
  Image,
  type ImageURISource,
  type StyleProp,
  StyleSheet,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';
import { SvgUri } from 'react-native-svg';

import type {
  FontIconSource,
  IconProvider,
  IconSource,
  SvgIconSource,
} from '../../../../types/icon.js';
import type { SurfaceImageSource } from '../../../../types/image.js';

/*** Renders a resolved portable icon using the configured font or SVG runtime. */
export function PortableIcon(props: PortableIconProps) {
  if ('source' in props) return renderSvgIcon(props);

  const { provider } = props;
  const sharedProps = {
    color: props.color,
    size: props.size,
    style: props.style,
    testID: props.testID,
  };

  switch (provider) {
    case undefined:
    case 'Ionicons':
      assertKnownIconName(props.name, ioniconsGlyphs, 'Ionicons');
      return <Ionicons {...sharedProps} name={props.name} />;
    case 'FontAwesome':
      assertKnownIconName(props.name, fontAwesomeGlyphs, 'FontAwesome');
      return <FontAwesome {...sharedProps} name={props.name} />;
    case 'FontAwesome5':
      return renderFontAwesome5(props, sharedProps);
    case 'FontAwesome6':
      return renderFontAwesome6(props, sharedProps);
    case 'MaterialDesignIcons':
      assertKnownIconName(props.name, materialDesignGlyphs, 'MaterialDesignIcons');
      return <MaterialDesignIcons {...sharedProps} name={props.name} />;
    default:
      return assertNever(provider, 'provider');
  }
}

interface PortableIconPresentationProps {
  color: string;
  size: number;
  testID?: string;
}

type FontPortableIconProps = FontIconSource &
  PortableIconPresentationProps & { style?: StyleProp<TextStyle> };
type SvgPortableIconProps = SvgIconSource &
  PortableIconPresentationProps & { style?: StyleProp<ViewStyle> };
type PortableIconProps = FontPortableIconProps | SvgPortableIconProps;
type SharedIconProps = PortableIconPresentationProps & { style?: StyleProp<TextStyle> };

const styles = StyleSheet.create({ bundledSvgImage: { height: '100%', width: '100%' } });

/*** Resolves an SVG URI directly or through React Native's bundled-asset API. */
function resolveSvgIconUri(source: SurfaceImageSource): null | string {
  if (typeof source === 'string') return source;
  if (isImageUriSource(source) && typeof source.uri === 'string') return source.uri;
  if (typeof Image.resolveAssetSource !== 'function') return null;
  return Image.resolveAssetSource(source)?.uri ?? null;
}

/*** Narrows a React Native image source to one URI-bearing source object. */
function isImageUriSource(source: Exclude<SurfaceImageSource, string>): source is ImageURISource {
  return typeof source === 'object' && 'uri' in source;
}

/*** Renders URI-backed SVGs and bundled SVG image assets. */
function renderSvgIcon(props: SvgPortableIconProps) {
  const uri = resolveSvgIconUri(props.source);
  if (uri) {
    return (
      <SvgUri
        {...svgColorProps(props)}
        height={props.size}
        style={props.style}
        testID={props.testID}
        uri={uri}
        width={props.size}
      />
    );
  }

  const imageSource = typeof props.source === 'string' ? { uri: props.source } : props.source;
  return (
    <View style={[{ height: props.size, width: props.size }, props.style]} testID={props.testID}>
      <Image source={imageSource} style={styles.bundledSvgImage} {...svgTintProps(props)} />
    </View>
  );
}

/*** Uses the resolved theme color only when the SVG source requests tinting. */
function svgColorProps(props: SvgPortableIconProps): { color?: string } {
  return props.colorMode === 'intrinsic' ? {} : { color: props.color };
}

/*** Avoids React Native Image tinting when an SVG owns its own colors. */
function svgTintProps(props: SvgPortableIconProps): { tintColor?: string } {
  return props.colorMode === 'intrinsic' ? {} : { tintColor: props.color };
}

/*** Rejects unsupported icon configuration at runtime. */
function assertNever(value: never, configuration: string): never {
  throw new Error(`Unsupported icon ${configuration}: ${String(value)}`);
}

/*** Verifies that a public string name exists in the selected icon provider's bundled glyph map. */
function assertKnownIconName<TName extends string>(
  name: string,
  glyphs: Readonly<Record<TName, number>>,
  provider: IconProvider,
): asserts name is TName {
  if (!(name in glyphs)) throw new Error(`Unsupported ${provider} icon name: ${name}`);
}

/*** Renders one FontAwesome5 variant. */
function renderFontAwesome5(
  props: Extract<IconSource, { provider: 'FontAwesome5' }>,
  sharedProps: SharedIconProps,
) {
  const { variant } = props;

  switch (variant) {
    case 'brand':
      assertKnownIconName(props.name, fontAwesome5BrandGlyphs, 'FontAwesome5');
      return <FontAwesome5 {...sharedProps} iconStyle="brand" name={props.name} />;
    case 'regular':
      assertKnownIconName(props.name, fontAwesome5RegularGlyphs, 'FontAwesome5');
      return <FontAwesome5 {...sharedProps} iconStyle="regular" name={props.name} />;
    case 'solid':
      assertKnownIconName(props.name, fontAwesome5SolidGlyphs, 'FontAwesome5');
      return <FontAwesome5 {...sharedProps} iconStyle="solid" name={props.name} />;
    default:
      return assertNever(variant, 'FontAwesome5 variant');
  }
}

/*** Renders one FontAwesome6 variant. */
function renderFontAwesome6(
  props: Extract<IconSource, { provider: 'FontAwesome6' }>,
  sharedProps: SharedIconProps,
) {
  const { variant } = props;

  switch (variant) {
    case 'brand':
      assertKnownIconName(props.name, fontAwesome6BrandGlyphs, 'FontAwesome6');
      return <FontAwesome6 {...sharedProps} iconStyle="brand" name={props.name} />;
    case 'regular':
      assertKnownIconName(props.name, fontAwesome6RegularGlyphs, 'FontAwesome6');
      return <FontAwesome6 {...sharedProps} iconStyle="regular" name={props.name} />;
    case 'solid':
      assertKnownIconName(props.name, fontAwesome6SolidGlyphs, 'FontAwesome6');
      return <FontAwesome6 {...sharedProps} iconStyle="solid" name={props.name} />;
    default:
      return assertNever(variant, 'FontAwesome6 variant');
  }
}
