# ListOntologyVersionsResponseContent

Standard pagination output

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**next_token** | **str** | Opaque token for fetching the next page; absent when there are no more results. | [optional] 
**versions** | [**List[OntologyVersionSummary]**](OntologyVersionSummary.md) | This page of versions, newest first. | 
**active_version** | **float** | Version the namespace currently serves; absent when nothing is deployed, and while the namespace serves an ontology accepted before it had versions (&#x60;servesUnversionedOntology&#x60;). On every page. | [optional] 
**latest_deployment** | [**OntologyDeployment**](OntologyDeployment.md) |  | [optional] 
**serving_deployment** | [**OntologyDeployment**](OntologyDeployment.md) |  | [optional] 
**reset_after_version** | **float** | Reset floor: versions at or below it belong to a deleted ontology and cannot be deployed (&#x60;DeployOntologyVersion&#x60; returns 409). Absent until a domain ontology is deleted. On every page. | [optional] 
**serves_unversioned_ontology** | **bool** | True when the namespace has no version yet and serves an ontology accepted before it had versions: its next accept, or opening one of its proposals in the Ontology designer, records that ontology as v1. Absent otherwise. | [optional] 

## Example

```python
from coa_control_plane_server.models.list_ontology_versions_response_content import ListOntologyVersionsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListOntologyVersionsResponseContent from a JSON string
list_ontology_versions_response_content_instance = ListOntologyVersionsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListOntologyVersionsResponseContent.to_json())

# convert the object into a dict
list_ontology_versions_response_content_dict = list_ontology_versions_response_content_instance.to_dict()
# create an instance of ListOntologyVersionsResponseContent from a dict
list_ontology_versions_response_content_from_dict = ListOntologyVersionsResponseContent.from_dict(list_ontology_versions_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


