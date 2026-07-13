/* 
    get a theme icon based on display_template or format 
    return svg sprite
*/
function getIcon(objectTemplate, objectFormat, svgType) {
    var iconTemplate, iconId, iconTitle
    if (objectTemplate && objectTemplate != "") {
        iconTemplate = objectTemplate
    } else if (objectFormat && objectFormat != "") {
        iconTemplate = objectFormat
    } else {
        iconTemplate = ""
    }
    // choose icon
    if (iconTemplate.includes("image")) {
        iconId = "icon-image"
        iconTitle = "icône de fichier image"
    } else if (iconTemplate.includes("pdf")) {
        iconId = "icon-pdf"
        iconTitle = "icône de fichier PDF"
    } else if (iconTemplate.includes("video")) {
        iconId = "icon-video"
        iconTitle = "icône de fichier vidéo"
    } else if (iconTemplate.includes("audio")) {
        iconId = "icon-audio"
        iconTitle = "icône de fichier audio"
    } else if (iconTemplate.includes("panorama")) {
        iconId = "icon-panorama"
        iconTitle = "icône de fichier panorama"
    } else if (iconTemplate.includes("compound")) {
        iconId = "icon-compound-object"
        iconTitle = "icône d’objet composé"
    } else if (iconTemplate.includes("multiple")) {
        iconId = "icon-multiple"
        iconTitle = "icône d’objet multiple"
    } else if (iconTemplate.includes("record")) {
        iconId = "icon-record"
        iconTitle = "icône d’enregistrement"
    } else {
        iconId = "icon-default"
        iconTitle = "icône de fichier"
    }
    if (svgType == "thumb") {
        // svg sprite as thumb
        return '<svg class="bi text-body img-fluid" fill="currentColor" role="img"><title>' + iconTitle + '</title><use href="{{ "/assets/css/cb-icons.svg" | relative_url }}#' + iconId + '"/></svg>'
    } else if (svgType == "hidden") {
        // svg as sprite with aria-hidden
        return '<svg class="bi icon-sprite" aria-hidden="true"><use href="{{ "/assets/css/cb-icons.svg" | relative_url }}#' + iconId + '"/></svg>'
    } else {
        // svg as sprite
        return '<svg class="bi icon-sprite" aria-label="' + iconTitle + '"><use href="{{ "/assets/css/cb-icons.svg" | relative_url }}#' + iconId + '"/></svg>'
    }
}
