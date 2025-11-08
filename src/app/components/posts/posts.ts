import { Component, Input } from '@angular/core';
import { PostDataService } from '../../services/post-data.service'
import { PostData } from 'src/app/models/postdata';

@Component({
  selector: 'app-posts',
  standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  postDataList: PostData[] = []
  constructor (
    private postDataService: PostDataService
  ) {
    this.postDataList = this.postDataService.getAllPostData() 
  }

}
