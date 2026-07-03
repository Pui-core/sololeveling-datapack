# 俺だけレベルアップな件 データパック 初期化
scoreboard objectives add solo_level dummy "レベル"
scoreboard objectives add solo_xp dummy "XP"
scoreboard objectives add solo_xpreq dummy "必要XP"
scoreboard objectives add solo_mana dummy "MP"
scoreboard objectives add solo_manamax dummy "最大MP"
scoreboard objectives add solo_timer dummy
scoreboard objectives add solo_calc dummy
scoreboard objectives add solo_status trigger "ステータス表示"
scoreboard objectives add solo_arise trigger "影の兵士召喚"

# 計算用定数
scoreboard players set #ten solo_calc 10
scoreboard players set #two solo_calc 2
scoreboard players set #c25 solo_calc 25

# 影の兵士チーム（発光色）
team add solo_shadows
team modify solo_shadows color dark_purple

tellraw @a [{"text":"[システム] ","color":"aqua","bold":true},{"text":"『俺だけレベルアップな件』データパックが有効になりました。","color":"white"}]
tellraw @a [{"text":"[システム] ","color":"aqua","bold":true},{"text":"/trigger solo_status でステータスを確認できます。","color":"gray"}]
