import { Injectable } from '@angular/core';
import { APP_CENTRE_GESTION } from '../../../../_core/routes/frontend.root';
import { HttpClient } from '@angular/common/http';
import { URL_API } from '../../../../_core/routes/backend.root';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CentreGestionService {
    url : string = APP_CENTRE_GESTION + 'centre_gestion';
  constructor(private http: HttpClient) { }

  /**
   * get All
   * @param params
   */
  getAll(params: any = {}): Observable<any[]> {
    return this.http.get<any[]>(URL_API.baseUrl + this.url, {
      params,
    });
  }

  /**
   * create
   * @param _object
   * @param params
   */
  create(_object: any, params = {}): Observable<any> {
    return this.http.post<any>(
      URL_API.baseUrl + this.url,
      _object,
      { params }
    );
  }

  /**
   * update
   * @param _object
   */
  update(_object: any): Observable<any> {
    return this.http.put<any>(
      URL_API.baseUrl + this.url + "/" + _object._id,
      _object
    );
  }

  /**
   * delete
   * @param id
   */
  delete(id: string): Observable<any> {
    return this.http.delete<any>(
      URL_API.baseUrl + this.url + "/" + id
    );
  }


  /**
   * get one
   * @param id
   */
  getOne(id: string): Observable<any> {
    return this.http.get<any>(
      URL_API.baseUrl + this.url + "/" + id
    );
  }


}
