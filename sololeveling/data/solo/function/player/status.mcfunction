# システム風ステータスウィンドウ
tellraw @s [{"text":"╔═══════ ","color":"dark_aqua"},{"text":"S T A T U S","color":"aqua","bold":true},{"text":" ═══════","color":"dark_aqua"}]

# ハンターランク
execute if score @s solo_level matches ..9 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"E級ハンター","color":"gray","bold":true}]
execute if score @s solo_level matches 10..19 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"D級ハンター","color":"white","bold":true}]
execute if score @s solo_level matches 20..29 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"C級ハンター","color":"yellow","bold":true}]
execute if score @s solo_level matches 30..39 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"B級ハンター","color":"gold","bold":true}]
execute if score @s solo_level matches 40..49 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"A級ハンター","color":"red","bold":true}]
execute if score @s solo_level matches 50.. run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"ランク: ","color":"white"},{"text":"S級ハンター","color":"light_purple","bold":true}]

tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"Lv. ","color":"white"},{"score":{"name":"@s","objective":"solo_level"},"color":"yellow","bold":true}]
tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"XP: ","color":"white"},{"score":{"name":"@s","objective":"solo_xp"},"color":"aqua"},{"text":" / ","color":"gray"},{"score":{"name":"@s","objective":"solo_xpreq"},"color":"aqua"}]
tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"MP: ","color":"white"},{"score":{"name":"@s","objective":"solo_mana"},"color":"blue"},{"text":" / ","color":"gray"},{"score":{"name":"@s","objective":"solo_manamax"},"color":"blue"}]

execute if score @s solo_level matches 10.. run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"影の抽出: ","color":"light_purple"},{"text":"/trigger solo_arise","color":"dark_purple","clickEvent":{"action":"run_command","value":"/trigger solo_arise"}},{"text":"（MP5）","color":"gray"}]
execute if score @s solo_level matches ..9 run tellraw @s [{"text":"║ ","color":"dark_aqua"},{"text":"影の抽出: ","color":"gray"},{"text":"Lv10で解放","color":"dark_gray"}]

tellraw @s [{"text":"╚══════════════════════","color":"dark_aqua"}]
playsound minecraft:block.note_block.pling master @s ~ ~ ~ 0.5 2
