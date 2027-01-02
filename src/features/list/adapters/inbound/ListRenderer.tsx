import React from 'react';
import { FlatList, SectionList } from 'react-native';

import type { ListOptions, ListRendererProps, ListSection } from '../../../../types/list.js';
import { Divider } from '../../../layout/public.js';

import { ListSectionHeader } from './ListSectionHeader.js';
import { StaticList } from './StaticList.js';
import { useListVisibility } from './useListVisibility.js';

/*** Chooses the native virtualized renderer or embedded presentation for one ordered list. */
export function ListRenderer<T>(props: ListRendererProps<T>) {
  const passive = props.interactionPolicy === 'passive';
  const onViewableItemsChanged = useListVisibility(props.onVisibleItemsChange, passive);
  if (!props.scrollEnabled || passive) return <StaticList {...props} />;

  const nativeProps = {
    ...createNativeListProps(props),
    keyExtractor: props.keyExtractor,
    renderItem: ({ item, index }: { index: number; item: T }) => (
      <>{props.renderItem(item, index)}</>
    ),
    onViewableItemsChanged,
  };

  if (props.sections !== undefined) {
    return (
      <SectionList<T, ListSection<T>>
        {...nativeProps}
        renderSectionHeader={({ section }) => <ListSectionHeader title={section.title} />}
        sections={props.sections}
        stickySectionHeadersEnabled={
          !props.horizontal && (props.stickySectionHeadersEnabled ?? true)
        }
      />
    );
  }
  return <FlatList<T> {...nativeProps} data={props.data} />;
}

/*** Maps semantic list options to the common React Native virtualized-list props. */
function createNativeListProps(props: ListOptions) {
  return {
    bounces: props.bounces,
    contentContainerStyle: props.contentContainerStyle,
    horizontal: props.horizontal,
    initialNumToRender: props.initialNumToRender,
    ItemSeparatorComponent: props.showSeparators
      ? props.horizontal
        ? HorizontalSeparator
        : VerticalSeparator
      : undefined,
    ListEmptyComponent: props.empty !== undefined ? <>{props.empty}</> : undefined,
    ListFooterComponent: props.footer !== undefined ? <>{props.footer}</> : undefined,
    ListHeaderComponent: props.header !== undefined ? <>{props.header}</> : undefined,
    maxToRenderPerBatch: props.maxToRenderPerBatch ?? 10,
    onEndReached: props.onEndReached,
    onEndReachedThreshold: props.onEndReachedThreshold ?? 2,
    onRefresh: props.onRefresh,
    refreshing: props.refreshing ?? false,
    showsHorizontalScrollIndicator: props.showsScrollIndicator ?? true,
    showsVerticalScrollIndicator: props.showsScrollIndicator ?? true,
    style: props.style,
    testID: props.testID,
    windowSize: props.windowSize,
  };
}

/*** Renders a subtle separator between horizontally arranged items. */
function HorizontalSeparator() {
  return <Divider color="border" orientation="vertical" />;
}

/*** Renders a subtle separator between vertically arranged items. */
function VerticalSeparator() {
  return <Divider color="border" />;
}
