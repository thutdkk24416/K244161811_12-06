function addNode()
{
    var content = document.getElementById("addContent").value
    var position = document.getElementById("addPosition").value

    var li = document.createElement("li")
    li.innerHTML = content

    var ul = document.getElementById("weblist")
    var items = ul.getElementsByTagName("li")

    if (position == "" || position >= items.length)
    {
        // Không có vị trí hoặc vị trí lớn hơn số phần tử -> thêm vào cuối
        ul.appendChild(li)
    }
    else
    {
        // Chèn vào trước phần tử đang ở vị trí đó
        var node = items[position]
        ul.insertBefore(li, node)
    }
}

function removeNode()
{
    var position = document.getElementById("removePosition").value

    var ul = document.getElementById("weblist")
    var items = ul.getElementsByTagName("li")

    var node = items[position]
    ul.removeChild(node)
}

function modifyNode()
{
    var newContent = document.getElementById("modifyContent").value
    var position = document.getElementById("modifyPosition").value

    var ul = document.getElementById("weblist")
    var items = ul.getElementsByTagName("li")

    var oldNode = items[position]

    var newLi = document.createElement("li")
    newLi.innerHTML = newContent

    ul.replaceChild(newLi, oldNode)
}
