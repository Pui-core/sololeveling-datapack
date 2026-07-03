# Lv10到達: 影の抽出解放
tellraw @s [{"text":"[システム] ","color":"dark_purple","bold":true},{"text":"隠しクエスト達成 —— 『影の君主』の力が覚醒しました。","color":"light_purple"}]
tellraw @s [{"text":"[システム] ","color":"dark_purple","bold":true},{"text":"/trigger solo_arise で影の兵士を召喚できます（MP5消費）。","color":"gray"}]
playsound minecraft:entity.wither.spawn master @s ~ ~ ~ 0.6 1.5
