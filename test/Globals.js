let accessToken = "";
let refreshToken = "";
let expires = "";
let companyId = "000000000000000000000008";
let baseUrl = "https://sample-api.invalid/";
let userId = "";
let enterpriseId = "000000000000000000000009";
let serviceId = "";
let resourceId = "";
let resourceExternalId = "";
let bookingId = "";
let bookingSecret = "";
let serviceCategoryId = "";
let globalServiceIdToReset = '00000000000000000000000a';
let resourceCategoryId = "00000000000000000000000b";
let appointmentId = "";
let enterpriseCustomerId = "";
let enterpriseCustomFieldCategoryId = "";
let timeShiftId = "";
let customers_customfield_id = "";
let customers_customfield_Category_Id = "";
let groupServiceCategoryId = "00000000000000000000000c";
let groupServiceId = "";


export function setAccessToken(token) {
  accessToken = token;
};

export function setRefreshToken(token) {
  refreshToken = token;
};

export function setExpires(exp) {
  expires = exp;
};

export function setUserId(id){
  userId = id;
};

export function setServiceId(id){
  serviceId = id;
};

export function setResourceId(id){
  resourceId = id;
};

export function setResourceExternalId(id){
  resourceExternalId = id;
};

export function setBookingId(id){
  bookingId = id;
};

export function setBookingSecret(secret){
  bookingSecret = secret;;
};

export function setServiceCategoryId(id){
  serviceCategoryId = id;
};

export function setResourceCategoryId(id){
  resourceCategoryId = id;
};

export function setAppointmentId(id){
  appointmentId = id;
};

export function setEnterpriseCustomerId(id){
  enterpriseCustomerId = id;
};

export function setEnterpriseCustomFieldCategoryId(id){
  enterpriseCustomFieldCategoryId = id;
};

export function setTimeShiftId(id){
  timeShiftId = id;
};

export function setCustomersCustomFieldId(id){
 customers_customfield_id = id;
};

export function setCustomers_CustomFieldCategoryId(id){
  customers_customfield_Category_Id = id;
};

export function setGroupServiceCategoryId(id){
  groupServiceCategoryId = id;
};

export function setGroupServiceId(id){
  groupServiceId = id;
};

///GETTERS////////////////////////////////////////////////////////////////



export function getAccessToken() {
  return accessToken;
};

export function getRefreshToken() {
  return refreshToken;
};

export function getExpires() {
  return expires;
};

export function getUserId(){
  return userId;
};

export function getCompanyId(){
  return companyId;
};

export function getBaseUrl(){
  return baseUrl;
};

export function getEnterpriseId(){
  return enterpriseId;
};

export function getServiceId(){
  return serviceId;
};

export function getResourceId(){
  return resourceId;
};

export function getResourceExternalId(){
  return resourceExternalId;
};

export function getBookingId(){
  return bookingId;
};

export function getBookingSecret(){
  return bookingSecret;
};

export function getServiceCategoryId(){
  return serviceCategoryId;
};

export function getGlobalServiceIdToReset(){
  return globalServiceIdToReset;
};

export function getResourceCategoryId(){
  return resourceCategoryId;
};

export function getAppointmentId(){
  return appointmentId;
};

export function getEnterpriseCustomerId(){
  return enterpriseCustomerId;
};

export function getEnterpriseCustomFieldCategoryId(){
  return enterpriseCustomFieldCategoryId;
};

export function getTimeShiftId(){
  return timeShiftId;
};

export function getCustomerCustomfieldId(){
  return customers_customfield_id;
};

export function getCustomers_CustomFieldCategoryId(){
  return customers_customfield_Category_Id;
};

export function getGroupServiceCategoryId(){
  return groupServiceCategoryId;
};

export function getGroupServiceId(){
  return groupServiceId;
};