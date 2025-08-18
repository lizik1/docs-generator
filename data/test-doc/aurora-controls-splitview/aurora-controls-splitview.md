# QML-тип SplitView
Stack-based component **with configurable** number of displayed pages. [Подробнее...](#details)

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