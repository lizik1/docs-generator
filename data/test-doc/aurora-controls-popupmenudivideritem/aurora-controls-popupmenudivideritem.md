# QML-тип PopupMenuDividerItem
Элемент-разделитель для PopupMenu [details](#Подробнее...)

## Подробное описание { #details }
Данный компонент предназначен для визуального разделения пунктов меню
на группы.

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        Button {
            onClicked: popup.open()

            anchors.centerIn: parent
            text: "Show popup"

            PopupMenu {
                id: popup

                headerText: "Grouped items"

                PopupMenuItem { text: "First Group Item 1" }
                PopupMenuItem { text: "First Group Item 2" }
                PopupMenuItem { text: "First Group Item 3" }

                PopupMenuDividerItem {}

                PopupMenuItem { text: "Second Group Item 1" }
                PopupMenuItem { text: "Second Group Item 2" }
                PopupMenuItem { text: "Second Group Item 3" }

                PopupMenuDividerItem {}

                PopupMenuItem { text: "Third Group Item 1" }
                PopupMenuItem { text: "Third Group Item 2" }
                PopupMenuItem { text: "Third Group Item 3" }
            }
        }
    }
    
```