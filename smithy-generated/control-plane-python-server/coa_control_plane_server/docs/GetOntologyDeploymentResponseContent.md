# GetOntologyDeploymentResponseContent

One deploy or rollback attempt.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**deployment_id** | **str** | Identifier of the deployment. | 
**version** | **float** | Version being deployed. | 
**status** | [**OntologyDeploymentStatus**](OntologyDeploymentStatus.md) |  | 
**partial** | **bool** | True when the deployment failed after the graph swap; deploy the same version again to converge. | 
**progress** | **Dict[str, str]** | Per-step deployment state keyed by step name (&#x60;stage&#x60;, &#x60;swap&#x60;, &#x60;embeddings&#x60;, &#x60;registry&#x60;, &#x60;latest&#x60;, &#x60;notify&#x60;). | 
**requested_by** | **str** | Principal that requested the deployment. | [optional] 
**error** | **str** | Failure reason when &#x60;status&#x60; is &#x60;DEPLOY_FAILED&#x60;. | [optional] 
**created_at** | **str** | ISO-8601 creation timestamp. | [optional] 
**updated_at** | **str** | ISO-8601 timestamp of the last update. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_ontology_deployment_response_content import GetOntologyDeploymentResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetOntologyDeploymentResponseContent from a JSON string
get_ontology_deployment_response_content_instance = GetOntologyDeploymentResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetOntologyDeploymentResponseContent.to_json())

# convert the object into a dict
get_ontology_deployment_response_content_dict = get_ontology_deployment_response_content_instance.to_dict()
# create an instance of GetOntologyDeploymentResponseContent from a dict
get_ontology_deployment_response_content_from_dict = GetOntologyDeploymentResponseContent.from_dict(get_ontology_deployment_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


