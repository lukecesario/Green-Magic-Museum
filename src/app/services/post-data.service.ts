import { Injectable } from '@angular/core';
import { PostData } from '../models/postdata';
import { StorageImage } from '@aws-amplify/ui-react-storage'

@Injectable({
  providedIn: 'root'
})
export class PostDataService { 

    constructor () {}

    postDataList: PostData[] = [
      {
        text: "This is a post text",
        images: "[url1,url2]",
        date: "11/7/25",
        id: "id1"
      },
      {
        text: "This is another post text",
        images: "[]",
        date: "11/6/25",
        id: "id2"
      }
    ]

  getAllPostData(): PostData[] {
    return this.postDataList;
  }

  getPostDataById(id: string): PostData | undefined {
    return this.postDataList.find((postData) => postData.id === id);
  }

}
