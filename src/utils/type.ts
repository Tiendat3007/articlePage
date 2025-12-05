interface UserType{
    id:number
    firstName:string
    lastName:string
    email:string
    password:string
    avatar?:string
    status?:boolean
    role:string
}
interface ArticleType{
    id:string
    title:string
    entryId:number
    userId:number
    content:string
    mood:string
    status:string
    image:string
    date: string
    category?:string|undefined

}
interface EntriesType{
    id:string,
    name:string
}


export {type UserType,type ArticleType,type EntriesType}