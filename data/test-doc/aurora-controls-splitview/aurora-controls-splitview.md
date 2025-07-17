# QML-тип SplitView
Stack-based component with configurable number of displayed pages. [details](#Подробнее...)

## Свойства { #properties }
* [count](#count-prop) : int 
* [firstActiveItem](#firstActiveItem-prop) : Item 
* [lastActiveItem](#lastActiveItem-prop) : Item 
* [firstItem](#firstItem-prop) : Item 
* [minActiveItems](#minActiveItems-prop) : int 
* [maxActiveItems](#maxActiveItems-prop) : int 
* [pinnedItem](#pinnedItem-prop) : Item 
* [splitter](#splitter-prop) : Component

## Методы { #methods }
* [clear()](#clear-method)
* [get()](#get-method)
* [pop()](#pop-method)
* [push()](#push-method)
* [scrollFirstActiveItemForward()](#scrollFirstActiveItemForward-method)
* [scrollFirstActiveItemBack()](#scrollFirstActiveItemBack-method)
* [setMinActiveItems()](#setMinActiveItems-method)
* [setMaxActiveItems()](#setMaxActiveItems-method)

## Подробное описание { #details }
SplitView implements a stack-based navigation model, that displays one or multiple items arranged
horizontally from left to right.

Stack-based navigation model makes it simple to provide hierarchical navigation within an application.
When the application is required to provide a page of content, a new page can be pushed into the
SplitView; if a user requests to return to the previous page, the current page can be popped to reveal
the previous page. Otherwise, another page can be pushed into the SplitView to navigate deeper into the
user interface hierarchy, and so on.

SplitView can be configured to display one or more items from the top of the stack. This, for example,
can be used to display a single top-most page in portrait orientation, and multiple top-most pages in
landscape orientation.

The following code example demonstrates pushing and popping items from the SplitView:

```qml

    import QtQuick 2.0
    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    ApplicationWindow {
        initialPage: Component {
            Page {
                allowedOrientations: defaultAllowedOrientations

                SplitView {
                    id: splitView

                    anchors.fill: parent
                    splitter: Rectangle {
                        color: Theme.rgba(Theme.highlightColor, Theme.opacityLow)
                        width: 2
                    }

                    Component.onCompleted: splitView.push(mainView)
                }

                Component {
                    id: mainView

                    Item {
                        id: root

                        Column {
                            width: parent.width
                            spacing: Theme.paddingLarge

                            PageHeader { title: "Page " + (root.SplitView.index + 1) }

                            Button {
                                text: "Next page"
                                anchors.horizontalCenter: parent.horizontalCenter
                                onClicked: splitView.push(mainView)
                            }

                            Button {
                                text: "Previous page"
                                anchors.horizontalCenter: parent.horizontalCenter
                                onClicked: splitView.pop()
                            }
                        }
                    }
                }
            }
        }
    }
    
```

## Описание свойств {#описание-свойств} 
```qml { #count-prop }
count : int
```
Reports the number of items in the SplitView.

```qml { #firstActiveItem-prop }
firstActiveItem : Item
```
This property holds the left-most item displayed by the SplitView, or `null` if the SplitView is empty.

**См.также** 
```qml { #lastActiveItem-prop }
lastActiveItem : Item
```
This property holds the right-most item displayed by the SplitView, which is the last item in the
SplitView stack, or `null` if the SplitView is empty.

```qml { #firstItem-prop }
firstItem : Item
```
This property holds the first item in the SplitView, or `null` if the SplitView is empty.

**См.также** 
```qml { #minActiveItems-prop }
minActiveItems : int
```
This property holds the minimum number of active items in the SplitView that the SplitView allows to reach
through back navigation using back-stepping gesture or back-indicator. See [Interactive Navigation](#interactive-navigation)
more information. Default value is `2`.

**См.также** 
```qml { #maxActiveItems-prop }
maxActiveItems : int
```
This property holds the maximum number of active items in the SplitView that the SplitView follows when
performing push/pop/scroll operations. See [Single- and Multi-Item Modes](#single--and-multi-item-modes) more information. Default value is `2`.

**См.также** 
```qml { #pinnedItem-prop }
pinnedItem : Item
```
This property holds the pinned item, or `null` if there is no pinned item in the SplitView. See
[Item Pinning](#item-pinning) more information.

```qml { #splitter-prop }
splitter : Component
```
This property holds the component to use as the splitter. See [Splitter](#splitter) more information.

## Описание методов {#описание-методов} 
```qml { #clear-method }
clear()
```
Removes all items from the SplitView.

The optional \a operationType parameter may be one of the following:


```qml { #get-method }
get()
```
Returns the item at position \a index in the SplitView, or `null` if the index is out of bounds.

```qml { #pop-method }
pop()
```
Pops one or more items off the SplitView. Returns the last active item, or `null` if pop failed or
SplitView is empty. If the \a item argument is specified, all items down to (but not including) \a item
will be popped. Otherwise, only the top item in the SplitView is popped.

The optional \a operationType parameter may be one of the following:

**См.также** 
```qml { #push-method }
push()
```
Pushes the specified \a item to the top of the stack. The item can be an [Item](#item) [Component](#component) or a
[QML](#url) Returns lastActiveItem, or `null` if push failed.

Pushing an item:

`ode`
splitView.push(someItem)
// or with properties:
splitView.push(someItem, {"color": "red"})
// or with preferred width:
splitView.push(someItem, {}, 3)
// or immediately:
splitView.push(someItem, {}, 4, SplitView.Immediate)
\endcode

The optional \a properties parameter specifies a map of properties to be set on the item.

The optional \a columnSpan parameter defines the preferred width of the item in the number of virtual
columns. Default value is `4`. See [Dimensions and Positioning](#dimensions-and-positioning) more information.

The optional \a operationType parameter may be one of the following:

**Примечание.** Pushing items that already exist in the SplitView is ignored.

```qml { #scrollFirstActiveItemForward-method }
scrollFirstActiveItemForward()
```
Increases the number of active items by \a number by shifting [firstActiveItem](#firstactiveitem)down the stack. If the
SplitView is empty, does nothing. If there are no more items in the SplitView, [firstActiveItem](#firstactiveitem)will be
set to the first item in the stack.

The optional \a operationType parameter may be one of the following:

**Примечание.** The maximum number of active items is limited to 12.
**См.также** 
```qml { #scrollFirstActiveItemBack-method }
scrollFirstActiveItemBack()
```
Decreases the number of active items by \a number by shifting [firstActiveItem](#firstactiveitem)up the stack. If the
SplitView is empty, does nothing. If there are no more items in the SplitView, [firstActiveItem](#firstactiveitem)will be
set to the last item in the stack.

The optional \a operationType parameter may be one of the following:

**См.также** 
```qml { #setMinActiveItems-method }
setMinActiveItems()
```
Sets [ App::minActiveItemsg ](#app::minactiveitemsg). If the \a number is less than `1`, `1` will be set. If the \a number is
greater than `12`, `12` will be set.

The optional \a operationType parameter may be one of the following:

**Примечание.** If [maxActiveItems](#maxactiveitems)property is less than \a number, it will be set to the \a number.

```qml { #setMaxActiveItems-method }
setMaxActiveItems()
```
Sets [maxActiveItems](#maxactiveitems)property. If the \a number is less than `1`, `1` will be set. If the \a number is
greater than `12`, `12` will be set.

The optional \a operationType parameter may be one of the following:

**Примечание.** If [minActiveItems](#minactiveitems)property is greater than \a number, it will be set to the \a number.