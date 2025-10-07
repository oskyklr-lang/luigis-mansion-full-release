// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile10 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile21 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile22 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile24 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile25 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile26 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile28 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile29 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile27 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile30 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level2":
            case "level2":return tiles.createTilemap(hex`1000100009030d03030d03030e03030d03030d080903030303030303030303030303030809010101010101010101010101010108090101010101010101010101010101080903030303070101010106030303030809020202070701010101060602020208090101070703030303030306060101080901010703030303030303030601010809050503030d030c04030d0303050508090505020202020b0a02020202050508090505010101010101010101010505080901010101010101010101010101010809010101010101010101010101010108090101010101010101010101010101080901010101010101010101010101010809010101010101010101010101010108`, img`
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
2 2 2 2 2 . . . . . . 2 2 2 2 2 
2 2 2 2 . . . . . . . . 2 2 2 2 
2 . . . . 2 2 2 2 2 2 . . . . 2 
2 . . . 2 2 2 2 2 2 2 2 . . . 2 
2 . . 2 2 2 2 2 2 2 2 2 2 . . 2 
2 . . 2 2 2 2 2 2 2 2 2 2 . . 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
2 . . . . . . . . . . . . . . 2 
`, [myTiles.transparency16,myTiles.tile9,myTiles.tile10,myTiles.tile21,myTiles.tile22,sprites.dungeon.stairSouth,sprites.dungeon.stairEast,sprites.dungeon.stairWest,myTiles.tile24,myTiles.tile25,myTiles.tile26,myTiles.tile28,myTiles.tile29,myTiles.tile27,myTiles.tile30], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile7":
            case "tile9":return tile9;
            case "myTile8":
            case "tile10":return tile10;
            case "myTile19":
            case "tile21":return tile21;
            case "myTile20":
            case "tile22":return tile22;
            case "myTile22":
            case "tile24":return tile24;
            case "myTile23":
            case "tile25":return tile25;
            case "myTile24":
            case "tile26":return tile26;
            case "myTile26":
            case "tile28":return tile28;
            case "myTile27":
            case "tile29":return tile29;
            case "myTile25":
            case "tile27":return tile27;
            case "myTile28":
            case "tile30":return tile30;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
