# QML-тип SplitView
Stack-based component with configurable number of displayed pages. [Подробнее...](#details)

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
through back navigation using back-stepping gesture or back-indicator. See Interactive Navigationfor
more information. Default value is `2`.

**См.также** 
```qml { #maxActiveItems-prop }
maxActiveItems : int
```
This property holds the maximum number of active items in the SplitView that the SplitView follows when
performing push/pop/scroll operations. See Single- and Multi-Item Modesfor more information. Default value is `2`.

**См.также** 
```qml { #pinnedItem-prop }
pinnedItem : Item
```
This property holds the pinned item, or `null` if there is no pinned item in the SplitView. See
Item Pinningfor more information.

```qml { #splitter-prop }
splitter : Component
```
This property holds the component to use as the splitter. See Splitterfor more information.

## Описание методов {#описание-методов} 
```qml { #clear-method }
clear()
```
Removes all items from the SplitView.

The optional 
```qml { #get-method }
get()
```
Returns the item at position 
```qml { #pop-method }
pop()
```
Pops one or more items off the SplitView. Returns the last active item, or `null` if pop failed or
SplitView is empty. If the **См.также** 
```qml { #push-method }
push()
```
Pushes the specified **Примечание.** Pushing items that already exist in the SplitView is ignored.

```qml { #scrollFirstActiveItemForward-method }
scrollFirstActiveItemForward()
```
Increases the number of active items by **Примечание.** The maximum number of active items is limited to 12.
**См.также** 
```qml { #scrollFirstActiveItemBack-method }
scrollFirstActiveItemBack()
```
Decreases the number of active items by **См.также** 
```qml { #setMinActiveItems-method }
setMinActiveItems()
```
Sets  property. If the **Примечание.** If  property is less than 
```qml { #setMaxActiveItems-method }
setMaxActiveItems()
```
Sets  property. If the **Примечание.** If  property is greater than