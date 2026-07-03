# データパックの全データ削除
kill @e[type=minecraft:wolf,tag=solo_shadow]
team remove solo_shadows

# 属性を初期値へ戻す
execute as @a run attribute @s minecraft:generic.max_health base set 20
execute as @a run attribute @s minecraft:generic.attack_damage base set 1
execute as @a run attribute @s minecraft:generic.movement_speed base set 0.1

scoreboard objectives remove solo_level
scoreboard objectives remove solo_xp
scoreboard objectives remove solo_xpreq
scoreboard objectives remove solo_mana
scoreboard objectives remove solo_manamax
scoreboard objectives remove solo_timer
scoreboard objectives remove solo_calc
scoreboard objectives remove solo_status
scoreboard objectives remove solo_arise

tellraw @a [{"text":"[システム] ","color":"aqua","bold":true},{"text":"『俺だけレベルアップな件』データパックをアンインストールしました。datapacksフォルダから削除してください。","color":"gray"}]
